import { Youtube, Instagram, Music2, Facebook, Twitter, Linkedin, Pin, Camera, Gamepad2, MessageCircle } from 'lucide-react';

const image_1 = "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg"; // Tomato
const image_2 = "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=1000"; // Potato
const image_3 = "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=1000"; // Onion
const image_4 = "https://images.unsplash.com/photo-1628773822503-93d6930e3478?auto=format&fit=crop&q=80&w=1000"; // General Farm
const user_profile = "https://randomuser.me/api/portraits/men/32.jpg";

export const assets = {
    user_profile
};

export const socialMediaLinks = {
    youtube: 'https://www.youtube.com',
    instagram: 'https://www.instagram.com',
    tiktok: 'https://www.tiktok.com',
    facebook: 'https://www.facebook.com',
    twitter: 'https://www.twitter.com',
    linkedin: 'https://www.linkedin.com/in',
    pinterest: 'https://www.pinterest.com',
    snapchat: 'https://www.snapchat.com/add',
    twitch: 'https://www.twitch.tv',
    discord: 'https://discord.com/users',
};

export function getProfileLink(platform, username) {
    if (!platform || !username) return null;
    const key = platform.toLowerCase();
    const base = socialMediaLinks[key];
    if (!base) return null;
    const cleanUsername = username.startsWith('@') ? username.slice(1) : username;
    return `${base}/${cleanUsername}`;
}

export const platformIcons = {
    youtube: <Youtube color='#FF0000' className='bg-[#FF000010] size-10 p-2 rounded' />,
    instagram: <Instagram color='#E1306C' className='bg-[#E1306C10] size-10 p-2 rounded' />,
    tiktok: <Music2 color='#000000' className='bg-[#00000010] size-10 p-2 rounded' />,
    facebook: <Facebook color='#1877F2' className='bg-[#1877F210] size-10 p-2 rounded' />,
    twitter: <Twitter color='#1DA1F2' className='bg-[#1DA1F210] size-10 p-2 rounded' />,
    linkedin: <Linkedin color='#0077B5' className='bg-[#0077B510] size-10 p-2 rounded' />,
    pinterest: <Pin color='#E60023' className='bg-[#E6002310] size-10 p-2 rounded' />,
    snapchat: <Camera color='#FFFC00' className='bg-[#FFFC0010] size-10 p-2 rounded' />,
    twitch: <Gamepad2 color='#9146FF' className='bg-[#9146FF10] size-10 p-2 rounded' />,
    discord: <MessageCircle color='#5865F2' className='bg-[#5865F210] size-10 p-2 rounded' />,
};

export const dummyUsers = [
    {
        id: 'user_1',
        email: 'farmer.ramesh@example.com',
        name: 'Ramesh Kumar',
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        createdAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
        updatedAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
    },
    {
        id: 'user_2',
        email: 'buyer.suresh@example.com',
        name: 'Suresh Patil',
        image: 'https://randomuser.me/api/portraits/men/45.jpg',
        createdAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
        updatedAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
    }
];

export const dummyListings = [
    {
        id: 'listing_1',
        ownerId: 'user_1',
        title: 'Fresh Organic Tomatoes (500kg)',
        platform: 'Vegetable',
        username: 'GreenFields',
        followers_count: 500,
        engagement_rate: 4,
        monthly_views: 850,
        niche: 'Organic',
        price: 16000,
        description: 'High quality Grade A Tomatoes from Nashik. Harvested this morning.',
        verified: true,
        monetized: true,
        country: 'India',
        age_range: 'N/A',
        status: 'active',
        featured: true,
        images: [image_1, image_4],
        platformAssured: true,
        owner: dummyUsers[0],
        isCredentialSubmitted: true,
        isCredentialVerified: true,
        isCredentialChanged: true,
        createdAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
        updatedAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
    },
    {
        id: 'listing_2',
        ownerId: 'user_1',
        title: 'Premium Potatoes (1000kg Batch)',
        platform: 'Vegetable',
        username: 'GreenFields',
        followers_count: 1000,
        engagement_rate: 3,
        monthly_views: 200,
        niche: 'Staple',
        price: 25000,
        description: 'Large size potatoes suitable for chips and commercial use.',
        verified: true,
        monetized: false,
        country: 'India',
        age_range: 'N/A',
        status: 'active',
        featured: false,
        images: [image_2, image_4],
        platformAssured: true,
        owner: dummyUsers[0],
        isCredentialSubmitted: true,
        isCredentialVerified: true,
        isCredentialChanged: false,
        createdAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
        updatedAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
    },
    {
        id: 'listing_3',
        ownerId: 'user_2',
        title: 'Nashik Red Onions (200kg)',
        platform: 'Vegetable',
        username: 'FarmFresh',
        followers_count: 200,
        engagement_rate: 5,
        monthly_views: 150,
        niche: 'Spicy',
        price: 5000,
        description: 'Export quality red onions. Dry and double skin.',
        verified: true,
        monetized: true,
        country: 'India',
        age_range: 'N/A',
        status: 'sold',
        featured: false,
        images: [image_3, image_4],
        platformAssured: true,
        owner: dummyUsers[1],
        isCredentialSubmitted: true,
        isCredentialVerified: true,
        isCredentialChanged: true,
        createdAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
        updatedAt: 'Thu Oct 16 2025 12:52:10 GMT+0530',
    }
];

export const dummyMessages = [
    {
        id: 'msg1',
        chatId: 'chat_1',
        sender_id: 'user_2',
        message: 'Is this tomato batch still available?',
        createdAt: '2025-10-29T09:00:00.000Z',
    },
    {
        id: 'msg2',
        chatId: 'chat_1',
        sender_id: 'user_1',
        message: 'Yes, ready for dispatch tomorrow.',
        createdAt: '2025-10-29T09:05:00.000Z',
    }
];

export const dummyChats = [
    {
        id: 'chat_1',
        chatUserId: 'user_2',
        ownerUserId: 'user_1',
        listingId: 'listing_1',
        active: true,
        lastMessage: 'Yes, ready for dispatch tomorrow.',
        isLastMessageRead: false,
        createdAt: '2025-10-28T12:34:56.000Z',
        updatedAt: '2025-10-29T09:05:00.000Z',
        messages: dummyMessages,
        ownerUser: dummyUsers[0],
        chatUser: dummyUsers[1],
        listing: dummyListings[0],
    }
];

export const dummyOrders = [
    {
        id: 'order_1',
        listingId: 'listing_1',
        ownerId: 'user_1',
        userId: 'user_2',
        amount: 16000,
        isPaid: true,
        createdAt: '2025-11-07T13:14:56.112Z',
        listing: dummyListings[0],
    },
    {
        id: 'order_2',
        listingId: 'listing_3',
        ownerId: 'user_2',
        userId: 'user_1',
        amount: 5000,
        isPaid: false,
        createdAt: '2025-11-10T09:00:23.832Z',
        listing: dummyListings[2],
    }
];

export const dummyWithdrawalRequests = [
    {
        id: 'wd_1',
        userId: 'user_1',
        amount: 5000,
        account: [
            { name: 'Account Holder Name', type: 'text', value: 'Ramesh Kumar' },
            { name: 'Bank Name', type: 'text', value: 'SBI' },
            { name: 'Account Number', type: 'number', value: '1234567890' },
        ],
        isWithdrawn: true,
        createdAt: '2025-11-09T06:00:35.759Z',
        updatedAt: '2025-11-09T13:05:26.385Z',
        user: dummyUsers[0],
    }
];
