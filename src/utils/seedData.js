import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const ngos = [
  { name: 'HelpFirst Foundation', logoInitials: 'HF', category: 'Medical', address: 'Bandra West, Mumbai, Maharashtra', lat: 19.0596, lng: 72.8295, status: 'verified', rating: 4.8, reviewCount: 234, description: 'Providing free medical care to underprivileged communities across Mumbai since 2015.', registeredNumber: 'MH/2019/0012345' },
  { name: 'GreenEarth Initiative', logoInitials: 'GE', category: 'Education', address: 'Koramangala, Bangalore, Karnataka', lat: 12.9352, lng: 77.6245, status: 'verified', rating: 4.6, reviewCount: 178, description: 'Bringing quality education to 50,000+ rural children through innovative programs.', registeredNumber: 'KA/2020/0023456' },
  { name: 'Annadaan Trust', logoInitials: 'AT', category: 'Food Security', address: 'Lajpat Nagar, New Delhi', lat: 28.5679, lng: 77.2431, status: 'verified', rating: 4.9, reviewCount: 412, description: 'Serving 10,000 free meals daily to homeless and migrant workers in Delhi.', registeredNumber: 'DL/2018/0034567' },
  { name: 'RiverSide Relief', logoInitials: 'RR', category: 'Disaster Relief', address: 'Guwahati, Assam', lat: 26.1445, lng: 91.7362, status: 'verified', rating: 4.7, reviewCount: 291, description: 'Rapid disaster response for flood victims across North-East India.', registeredNumber: 'AS/2017/0045678' },
  { name: 'Shakti Women Network', logoInitials: 'SW', category: 'Women Empowerment', address: 'T. Nagar, Chennai, Tamil Nadu', lat: 13.0418, lng: 80.2341, status: 'verified', rating: 4.5, reviewCount: 156, description: 'Empowering 20,000+ women through skill development and microfinancing.', registeredNumber: 'TN/2021/0056789' },
  { name: 'PawCare India', logoInitials: 'PC', category: 'Animal Welfare', address: 'Jubilee Hills, Hyderabad', lat: 17.4239, lng: 78.4073, status: 'waitlist', rating: 4.3, reviewCount: 89, description: 'Rescuing, treating, and rehoming stray animals across Hyderabad.', registeredNumber: 'TS/2022/0067890' },
];

const emergencyCases = [
  { title: 'Flood Victims in Assam Need Immediate Relief', category: 'Disaster', urgent: true, imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=600&q=80&fit=crop', amountRaised: 85000, goal: 150000, donorCount: 312, description: 'Over 10,000 families displaced by severe flooding. Food, shelter, and medicine urgently needed.' },
  { title: 'Medical Supplies for Rural Clinics in Rajasthan', category: 'Medical', urgent: true, imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80&fit=crop', amountRaised: 42000, goal: 80000, donorCount: 198, description: '50 rural clinics running out of essential medicines. Help us stock up before monsoon season.' },
  { title: 'Feed 500 Street Children in Mumbai', category: 'Food', urgent: true, imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80&fit=crop', amountRaised: 28500, goal: 50000, donorCount: 143, description: '500 street children sleeping hungry every night. Your ₹500 can feed a child for a week.' },
  { title: 'Rebuild School Destroyed by Cyclone in Odisha', category: 'Disaster', urgent: true, imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80&fit=crop', amountRaised: 120000, goal: 300000, donorCount: 521, description: 'Cyclone Remal destroyed the only school serving 800 students. Help us rebuild.' },
  { title: 'Cancer Treatment for 12-year-old Riya', category: 'Medical', urgent: true, imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=600&q=80&fit=crop', amountRaised: 180000, goal: 250000, donorCount: 847, description: 'Riya needs bone marrow transplant. Her family has exhausted all savings. Every rupee counts.' },
  { title: 'Winter Blankets for Himalayan Villages', category: 'Relief', urgent: false, imageUrl: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=600&q=80&fit=crop', amountRaised: 35000, goal: 60000, donorCount: 167, description: 'Temperature dropping to -15°C. 2000 families need warm blankets before winter sets in.' },
];

export async function seedFirestore() {
  console.log('🌱 Seeding Firestore with demo data...');
  const ngoRefs = [];
  for (const ngo of ngos) {
    const ref = await addDoc(collection(db, 'ngos'), { ...ngo, createdAt: serverTimestamp() });
    ngoRefs.push(ref.id);
  }
  for (let i = 0; i < emergencyCases.length; i++) {
    await addDoc(collection(db, 'emergencyCases'), {
      ...emergencyCases[i],
      ngoId: ngoRefs[i % ngoRefs.length],
      createdAt: serverTimestamp()
    });
  }
  console.log('✅ Firestore seeded successfully!');
}
