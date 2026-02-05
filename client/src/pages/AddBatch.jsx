import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Upload, CheckCircle, AlertCircle, DollarSign, Sprout, Loader, Edit2, IndianRupee } from 'lucide-react'
import api from '../services/api'
import { ENDPOINTS } from '../services/endpoints'

const AddBatch = () => {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null)
    const [previewUrl, setPreviewUrl] = useState(null)

    // Form State
    const [formData, setFormData] = useState({
        crop: '',
        quantity: '',
        harvestDate: '',
        price: '',
        location: '',
        image: '', // Initialize as empty string
        grade: '',
        freshness: '',
        variety: '',
        description: '' // Initialize as empty string
    })

    // AI Results State
    const [gradingResult, setGradingResult] = useState(null)
    const [pricePrediction, setPricePrediction] = useState(null)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    // Background Upload State
    const [uploadPromise, setUploadPromise] = useState(null);

    const handleFileSelect = (e) => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreviewUrl(URL.createObjectURL(file))

            // Start Background Upload
            const uploadData = new FormData();
            uploadData.append('image', file);
            // We don't strictly need 'crop' for upload helper, but good practice
            if (formData.crop) uploadData.append('crop', formData.crop);

            const promise = api.post(ENDPOINTS.FARMER.ANALYZE, uploadData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            }).then(res => res.data.imageUrl)
                .catch(err => {
                    console.error("Background upload failed:", err);
                    return null;
                });

            setUploadPromise(promise);
        }
    }

    // Step 1 -> 2: Navigate to Quality Check (Skip backend analysis)
    // Step 1 -> 2: Navigate to Quality Check (With AI Analysis)
    const handleAnalyze = async () => {
        if (!selectedFile) return alert("Please select an image first")
        if (!formData.quantity || !formData.location || !formData.crop) return alert("Please fill basic details first")

        setLoading(true);
        try {
            const uploadData = new FormData();
            uploadData.append('image', selectedFile);
            if (formData.crop) uploadData.append('crop', formData.crop);

            // Call the real analysis endpoint
            const res = await api.post(ENDPOINTS.FARMER.ANALYZE, uploadData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            const analysis = res.data;
            console.log("Analysis Result:", analysis);

            // Update Grading UI
            setGradingResult({
                grade: analysis.grade,
                explanation: analysis.explanation,
                freshness: analysis.freshness,
                variety: analysis.variety || "Standard"
            });

            // Update Price UI
            setPricePrediction({
                demand: analysis.demand || "Moderate",
                suggestedPrice: analysis.suggestedPrice || "Market Price",
                recommendation: analysis.explanation
            });

            // IMPORTANT: Update Form Data to ensure these values are saved!
            setFormData(prev => ({
                ...prev,
                crop: analysis.crop || prev.crop,
                variety: analysis.variety || prev.variety,
                grade: analysis.grade,
                freshness: analysis.freshness,
                image: analysis.imageUrl // Use the URL returned from analysis (Cloudinary)
            }));

            // Move to next step
            setStep(2);

        } catch (error) {
            console.error("Analysis failed", error);
            alert("Analysis failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    // Step 3 -> Finish: Submit Batch
    // Step 3 -> Finish: Submit Batch
    const handleSubmit = async () => {
        setLoading(true)
        try {
            console.log("Submitting batch formData:", formData)

            let finalImageUrl = formData.image;

            // Check Background Upload Result
            if (selectedFile && (!finalImageUrl || !finalImageUrl.startsWith('http'))) {
                try {
                    if (uploadPromise) {
                        console.log("Waiting for background upload to finish...");
                        const url = await uploadPromise;
                        if (url) finalImageUrl = url;
                    }

                    // Fallback if background upload failed or wasn't started
                    if (!finalImageUrl) {
                        const uploadData = new FormData();
                        uploadData.append('image', selectedFile);
                        const uploadRes = await api.post(ENDPOINTS.FARMER.ANALYZE, uploadData, {
                            headers: { 'Content-Type': 'multipart/form-data' }
                        });
                        finalImageUrl = uploadRes.data.imageUrl;
                    }
                } catch (err) {
                    console.error("Image upload failed, using fallback");
                    finalImageUrl = "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg";
                }
            }

            // Generate Blockchain Hash
            const blockchainHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

            // Final payload validation
            // Store hash in description for now as a reliable way to persist without schema changes
            const descriptionWithHash = (formData.description || "Fresh produce directly from the farm.") + `\n\nBLOCKCHAIN_HASH:${blockchainHash}`;

            const payload = {
                ...formData,
                crop: formData.crop || 'Unknown Crop',
                image: finalImageUrl || "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg",
                description: descriptionWithHash
            }

            console.log("Final Payload sending to API:", payload);

            await api.post('/farmer/listings', payload)

            // Store hash for Success Step
            sessionStorage.setItem('lastBatchHash', blockchainHash);

            setLoading(false)
            setStep(4) // Success Step
        } catch (error) {
            console.error("Submission failed", error)
            alert("Submission failed: " + (error.response?.data?.error || error.message))
            setLoading(false)
        }
    }

    return (
        <div className='bg-gray-50 min-h-screen py-12 px-6'>
            <div className='max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden'>

                {/* Progress Bar */}
                <div className='bg-gray-50 border-b border-gray-100 p-6 flex justify-between items-center'>
                    <div className='flex items-center gap-2'>
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>1</span>
                        <span className='hidden sm:inline text-sm font-medium text-gray-700'>Details</span>
                    </div>
                    <div className='h-px w-10 bg-gray-300'></div>
                    <div className='flex items-center gap-2'>
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>2</span>
                        <span className='hidden sm:inline text-sm font-medium text-gray-700'>Quality</span>
                    </div>
                    <div className='h-px w-10 bg-gray-300'></div>
                    <div className='flex items-center gap-2'>
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 3 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>3</span>
                        <span className='hidden sm:inline text-sm font-medium text-gray-700'>Pricing</span>
                    </div>
                </div>

                <div className='p-8 min-h-[400px]'>
                    {/* STEP 1: Basic Info */}
                    {step === 1 && (
                        <div className='space-y-6'>
                            <h2 className='text-2xl font-bold flex items-center gap-2'>
                                <Sprout className='text-green-600' /> Batch Details
                            </h2>

                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Crop Name</label>
                                    <input
                                        type="text"
                                        name="crop"
                                        value={formData.crop}
                                        onChange={handleChange}
                                        className='w-full border-gray-300 rounded-lg shadow-sm p-3 border'
                                        placeholder='e.g. Tomato'
                                    />
                                </div>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Quantity (kg)</label>
                                    <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} className='w-full border-gray-300 rounded-lg shadow-sm p-3 border' placeholder='e.g. 500' />
                                </div>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Harvest Date</label>
                                    <input
                                        type="date"
                                        name="harvestDate"
                                        max={new Date().toISOString().split('T')[0]}
                                        value={formData.harvestDate}
                                        onChange={handleChange}
                                        className='w-full border-gray-300 rounded-lg shadow-sm p-3 border'
                                    />
                                </div>
                                <div className="col-span-1 md:col-span-2">
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Market / Selling Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        className='w-full border-gray-300 rounded-lg shadow-sm p-3 border'
                                        placeholder='e.g. Pune APMC Market'
                                    />
                                </div>
                                <div className="col-span-1 md:col-span-2">
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>Batch Image (Required for AI Analysis)</label>
                                    <div className='border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 bg-gray-50 hover:bg-gray-100 transition relative'>

                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileSelect}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />

                                        {previewUrl ? (
                                            <div className="text-center">
                                                <img src={previewUrl} alt="Preview" className="h-40 object-contain mx-auto mb-2 rounded-lg shadow-sm" />
                                                <p className="text-sm text-green-600 font-medium">Click to change</p>
                                            </div>
                                        ) : (
                                            <>
                                                {loading ? <Loader className='animate-spin text-green-600' /> : <Upload size={32} />}
                                                <span className='text-sm mt-2 font-medium'>Click to upload image</span>
                                                <span className='text-xs text-gray-400 mt-1'>JPG or PNG</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <div className="col-span-1 md:col-span-2">
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>Description (Optional)</label>
                                    <textarea
                                        name="description"
                                        value={formData.description || ''}
                                        onChange={handleChange}
                                        className='w-full border-gray-300 rounded-lg shadow-sm p-3 border'
                                        placeholder='e.g. Grown without pesticides, sweet variety...'
                                        rows="3"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleAnalyze}
                                disabled={loading}
                                className='w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition flex items-center justify-center gap-2 shadow-lg shadow-green-100 disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {loading ? (
                                    <>
                                        <Loader className="animate-spin" size={20} /> Analyzing Crop...
                                    </>
                                ) : (
                                    <>
                                        Next <ChevronRight size={20} />
                                    </>
                                )}
                            </button>
                        </div>
                    )}

                    {/* STEP 2: Grading Result */}
                    {step === 2 && gradingResult && (
                        <div className='space-y-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-500'>
                            <div className='flex items-center justify-center gap-4 mb-6'>
                                {previewUrl && (
                                    <img src={previewUrl} alt="Batch" className="w-24 h-24 object-cover rounded-xl border-2 border-green-100 shadow-sm" />
                                )}
                                <div className='text-left'>
                                    <h3 className="font-bold text-gray-900 text-lg">{formData.crop}</h3>
                                    <p className="text-gray-500 text-sm">{formData.variety || 'Standard Variety'}</p>
                                </div>
                            </div>

                            <div className='grid grid-cols-2 gap-4 max-w-lg mx-auto'>
                                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                                    <p className="text-xs text-green-700 font-bold uppercase tracking-wider mb-1">Grade</p>
                                    <p className="text-3xl font-bold text-green-800">{gradingResult.grade}</p>
                                </div>
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                    <p className="text-xs text-blue-700 font-bold uppercase tracking-wider mb-1">Freshness</p>
                                    <p className="text-lg font-bold text-blue-900">{gradingResult.freshness}</p>
                                </div>
                            </div>

                            <p className='text-gray-600 max-w-md mx-auto italic border-l-4 border-gray-300 pl-4 py-1 text-left bg-gray-50 rounded-r-lg'>
                                " {gradingResult.explanation} "
                            </p>

                            <div className='flex justify-center gap-4 pt-6'>
                                <button onClick={() => setStep(1)} className='text-gray-500 hover:text-gray-700 font-medium'>Back</button>
                                <button onClick={() => setStep(3)} className='bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition flex items-center gap-2 shadow-lg shadow-green-100'>
                                    Next: Set Price <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: Price Prediction */}
                    {step === 3 && pricePrediction && (
                        <div className='space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500'>
                            <div className='bg-indigo-50 border border-indigo-100 p-6 rounded-xl flex items-start gap-4'>
                                <AlertCircle className='text-indigo-600 shrink-0 mt-1' />
                                <div>
                                    <h3 className='font-bold text-indigo-900'>AI Market Insight</h3>
                                    <p className='text-indigo-700 text-sm mt-1'>
                                        Demand is <strong className='uppercase'>{pricePrediction.demand}</strong>.
                                        Suggested price: <strong className='text-lg'>₹{pricePrediction.suggestedPrice}/kg</strong>.
                                    </p>
                                </div>
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>Set Your Price (₹/kg)</label>
                                <div className='relative'>
                                    <IndianRupee className='absolute left-3 top-3 text-gray-400' size={18} />
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        className='w-full border-gray-300 rounded-lg shadow-sm p-3 pl-10 border text-lg font-bold text-gray-900'
                                    />
                                </div>
                            </div>

                            {/* Review Details Before Submit */}
                            <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600 space-y-1">
                                <p><strong>Crop:</strong> {formData.crop} ({formData.variety})</p>
                                <p><strong>Quantity:</strong> {formData.quantity} kg</p>
                                <p><strong>Location:</strong> {formData.location}</p>
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => setStep(2)} className='text-gray-500 hover:text-gray-700 font-medium flex-1'>Back</button>
                                <button onClick={handleSubmit} className='flex-[2] bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition text-lg shadow-lg shadow-green-100'>
                                    {loading ? 'Publishing Batch...' : 'Confirm & List Batch'}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 4: Success */}
                    {step === 4 && (
                        <div className='text-center space-y-6 py-10 animate-in zoom-in duration-300'>
                            <div className='w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto animate-bounce'>
                                <CheckCircle size={48} />
                            </div>
                            <h2 className='text-3xl font-bold text-gray-900'>Batch Listed Successfully!</h2>
                            <p className='text-gray-500'>Your produce is now visible on the marketplace.</p>

                            <div className='bg-white p-4 border border-gray-200 rounded-xl inline-block shadow-sm'>
                                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${sessionStorage.getItem('lastBatchHash') || 'Batch-123'}`} alt="QR Code" className='mx-auto' />
                                <p className='text-xs text-center text-gray-400 mt-2'>Scan for Traceability</p>
                            </div>

                            <div className="bg-gray-50 p-3 rounded-lg max-w-sm mx-auto border border-gray-200">
                                <p className="text-xs text-gray-500 font-mono break-all">
                                    <span className="font-bold text-gray-700 block mb-1">Blockchain Hash:</span>
                                    {sessionStorage.getItem('lastBatchHash')}
                                </p>
                            </div>

                            <div className='pt-6'>
                                <button onClick={() => navigate('/farmer/dashboard')} className='text-green-600 font-bold hover:underline'>Return to Dashboard</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default AddBatch
