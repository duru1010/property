// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   Building2, MapPin, LayoutGrid, IndianRupee, Sparkles, Camera,
//   CheckCircle2, ChevronRight, ChevronLeft, Eye, Wifi,
//   Volume2, PawPrint, Upload, Plus, Minus,
//   Car, Compass, Trees, Shield,
//   Heart, X, Download, Check, Train, ShoppingBag, Stethoscope,
//   Video, RotateCcw, Calculator, School, Landmark
// } from 'lucide-react';

// // --- CONSTANTS & OPTIONS (5 STEPS) ---
// const STEPS = [
//   { id: 1, title: 'Basic & Location', subtitle: 'Type, property address & floor', icon: MapPin },
//   { id: 2, title: 'Specs & Layout', subtitle: 'Rooms, area & furnishings', icon: LayoutGrid },
//   { id: 3, title: 'Pricing & Loan Builder', subtitle: 'Financials & EMI builder', icon: IndianRupee },
//   { id: 4, title: 'Amenities & Insights', subtitle: 'Society, WFH & neighborhood', icon: Sparkles },
//   { id: 5, title: 'Media & Publish', subtitle: 'Photos, video & go live', icon: Camera },
// ];

// const SUB_TYPES_BY_CATEGORY = {
//   Residential: ['Flat / Apartment', 'Independent House', 'Villa / Banglo', 'Builder Floor', 'Studio', 'Penthouse'],
//   Commercial: ['Office Space', 'Retail Shop', 'Showroom', 'Co-working Space'],
//   Industrial: ['Warehouse', 'Industrial Shed', 'Factory'],
//   'Land / Plot': ['Residential Plot', 'Commercial Land', 'Agricultural Land'],
// };

// const FURNISHING_ITEMS = [
//   'Modular Kitchen',
//   'Wardrobes',
//   'Air Conditioners (AC)',
//   'Beds',
//   'Sofa Set',
//   'Dining Table',
//   'Refrigerator',
//   'Washing Machine',
//   'Water Purifier (RO)',
//   'Geysers',
// ];

// const OVERLOOKING_OPTIONS = [
//   'Main Road',
//   'Park / Garden',
//   'Swimming Pool',
//   'Clubhouse',
//   'City Skyline',
//   'Internal Courtyard',
// ];

// const SECURITY_OPTIONS = [
//   'Gated Community',
//   '24/7 Security Guard',
//   'CCTV Surveillance',
//   'Video Door Phone',
//   'Biometric / Smart Lock',
//   'Intercom Facility',
// ];

// const LIFESTYLE_OPTIONS = [
//   'Lift / Elevator',
//   'Clubhouse',
//   'Swimming Pool',
//   'Gymnasium',
//   'Children’s Play Area',
//   'Rainwater Harvesting',
//   'Waste Disposal',
//   'Jogging Track',
//   'Visitor Parking',
// ];

// const FIBER_PROVIDERS = [
//   'JioFiber',
//   'Airtel Xstream',
//   'ACT Fibernet',
//   'Tata Play Fiber',
//   'Local High-Speed Fiber',
// ];

// const PHOTO_CATEGORIES = [
//   { key: 'livingRoom', label: 'Living Room', sample: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80' },
//   { key: 'masterBedroom', label: 'Master Bedroom', sample: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80' },
//   { key: 'kitchen', label: 'Kitchen', sample: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' },
//   { key: 'bathrooms', label: 'Bathrooms', sample: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
//   { key: 'balconyView', label: 'Balcony View', sample: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
//   { key: 'exterior', label: 'Building Exterior', sample: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
//   { key: 'floorPlan', label: 'Floor Plan', sample: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80' },
// ];

// const INITIAL_DATA = {
//   // Step 1: Basic & Location
//   listingType: 'For Sale',
//   propertyCategory: 'Residential',
//   propertySubType: 'Apartment / flat',
//   projectName: '',
//   propertyAddress: '',
//   nearLandmark: '',
//   city: 'Pune',
//   locality: '',
//   pinCode: '',
//   floorNumber: '7',
//   totalFloors: '14',
//   wingName: 'Tower B',

//   // Step 2: Specs & Layout
//   configuration: '3 BHK',
//   customConfig: '',
//   areaUnit: 'sq. ft.',
//   carpetArea: '1250',
//   builtUpArea: '1480',
//   superBuiltUpArea: '1690',
//   bedrooms: 3,
//   bathrooms: 3,
//   balconies: 2,
//   servantRoom: false,
//   studyRoom: true,
//   poojaRoom: true,
//   furnishingStatus: 'Semi-Furnished',
//   selectedFurnishingDropdown: 'Modular Kitchen',
//   furnishingItems: ['Modular Kitchen', 'Wardrobes', 'Air Conditioners (AC)', 'Water Purifier (RO)', 'Geysers'],
//   propertyAge: '1–5 yrs',
//   possessionStatus: 'Ready to Move',
//   availableFrom: '2026-12-15',
//   entranceFacing: 'East',
//   overlooking: ['Park / Garden', 'Swimming Pool'],
//   coveredCarParking: 2,
//   coveredBikeParking: 1,
//   openParking: 0,
//   evCharging: true,

//   // Step 3: Pricing & Loan Builder
//   expectedPrice: '14500000',
//   priceNegotiable: true,
//   maintenanceAmount: '4500',
//   maintenanceFrequency: 'Monthly',
//   clubMembershipIncluded: true,
//   parkingChargesIncluded: true,
//   loanAmount: '10000000',
//   loanInterestRate: '8.5',
//   loanTenureYears: '20',

//   // Rent / Lease / PG
//   monthlyRent: '42000',
//   rentMaintenanceType: 'Extra',
//   rentMaintenanceAmount: '4500',
//   securityDepositAmount: '126000',
//   securityDepositMonths: 3,
//   lockInMonths: '6',
//   noticePeriodMonths: '2',
//   preferredTenants: ['Family', 'Company Lease'],

//   // Step 4: Amenities & Insights
//   powerBackup: '100% Full',
//   waterSupply: 'Both',
//   pipedGas: true,
//   securityFeatures: ['Gated Community', '24/7 Security Guard', 'CCTV Surveillance', 'Video Door Phone'],
//   lifestyleFeatures: ['Lift / Elevator', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Children’s Play Area', 'Rainwater Harvesting'],
//   fiberProviders: ['JioFiber', 'Airtel Xstream'],
//   mobileSignal: 'Strong',
//   dedicatedWorkNook: true,
//   crossVentilation: 'High',
//   ambientNoise: 'Quiet Residential',
//   petPolicy: 'Dogs & Cats Allowed',
//   walkMetroMins: '8',
//   walkGroceryMins: '3',
//   walkParkMins: '2',
//   walkHospitalMins: '10',
//   walkSchoolMins: '5',
//   walkBankMins: '4',
//   ownerPersonalNote: 'Waking up to birdsong overlooking the central podium garden while being 8 minutes from the Metro station makes this home extraordinarily peaceful yet super connected.',

//   // Step 5: Media & Publish
//   photos: {},
//   videoTourUrl: '',
// };

// // --- HELPER FUNCTIONS ---
// const formatCurrency = (val) => {
//   const num = Number(val);
//   if (!num || isNaN(num)) return '₹0';
//   if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
//   if (num >= 100000) return `₹${(num / 100000).toFixed(2)} Lac`;
//   return `₹${num.toLocaleString('en-IN')}`;
// };

// export default function App() {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(INITIAL_DATA);
//   const [showPreview, setShowPreview] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSaved, setLastSaved] = useState('Just now');
//   const [stepErrors, setStepErrors] = useState({});

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       const now = new Date();
//       setLastSaved(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
//     }, 800);
//     return () => clearTimeout(timer);
//   }, [formData]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = prev[field] || [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   // Calculate WFH Readiness Score (0 - 100)
//   const wfhScore = useMemo(() => {
//     let score = 15;
//     const fiberCount = formData.fiberProviders.length;
//     if (fiberCount >= 2) score += 30;
//     else if (fiberCount === 1) score += 20;

//     if (formData.mobileSignal === 'Strong') score += 20;
//     else if (formData.mobileSignal === 'Average') score += 10;

//     if (formData.dedicatedWorkNook) score += 10;
//     if (formData.studyRoom) score += 5;

//     if (formData.powerBackup === '100% Full') score += 15;
//     else if (formData.powerBackup === 'Partial') score += 8;

//     if (formData.ambientNoise === 'Quiet Residential') score += 5;

//     return Math.min(100, score);
//   }, [
//     formData.fiberProviders,
//     formData.mobileSignal,
//     formData.dedicatedWorkNook,
//     formData.studyRoom,
//     formData.powerBackup,
//     formData.ambientNoise,
//   ]);

//   // Calculate Price per sq. ft.
//   const pricePerSqFt = useMemo(() => {
//     const price = Number(formData.expectedPrice);
//     const area = Number(formData.carpetArea) || Number(formData.builtUpArea);
//     if (!price || !area) return 0;
//     const areaInSqFt = formData.areaUnit === 'sq. m.' ? area * 10.7639 : area;
//     return Math.round(price / areaInSqFt);
//   }, [formData.expectedPrice, formData.carpetArea, formData.builtUpArea, formData.areaUnit]);

//   // Loan Builder EMI Calculation
//   const loanSummary = useMemo(() => {
//     const principal = Math.max(0, Number(formData.loanAmount) || 0);
//     const annualRate = Math.max(0, Number(formData.loanInterestRate) || 0);
//     const years = Math.max(1, Number(formData.loanTenureYears) || 1);
//     const months = years * 12;
//     const monthlyRate = annualRate / 12 / 100;

//     if (!principal) {
//       return { emi: 0, totalInterest: 0, totalPayable: 0 };
//     }
//     if (monthlyRate === 0) {
//       const emi = Math.round(principal / months);
//       return { emi, totalInterest: 0, totalPayable: principal };
//     }

//     const factor = Math.pow(1 + monthlyRate, months);
//     const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
//     const totalPayable = emi * months;
//     const totalInterest = Math.max(0, totalPayable - principal);
//     return { emi, totalInterest, totalPayable };
//   }, [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]);

//   // Overall completion percentage across 5 steps
//   const completionPercent = useMemo(() => {
//     let filled = 0;
//     const checks = [
//       formData.projectName,
//       formData.locality,
//       formData.carpetArea,
//       formData.listingType === 'For Sale' ? formData.expectedPrice : formData.monthlyRent,
//       formData.fiberProviders.length > 0,
//       formData.ownerPersonalNote,
//       Object.keys(formData.photos).length > 0,
//     ];
//     checks.forEach((c) => {
//       if (c) filled++;
//     });
//     return Math.round((filled / checks.length) * 100);
//   }, [formData]);

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: {
//             url: ev.target.result,
//             name: file.name,
//           },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = {
//         url: cat.sample,
//         name: `${cat.key}_sample.jpg`,
//       };
//     });
//     updateField('photos', sampleMap);
//   };

//   // Step Validation for 5 Steps
//   const validateStep = (step) => {
//     const errors = {};
//     if (step === 1) {
//       if (!formData.projectName.trim()) errors.projectName = 'Project or building name is required';
//       if (!formData.locality.trim()) errors.locality = 'Locality or sector is required';
//     }
//     if (step === 2) {
//       if (!formData.carpetArea || Number(formData.carpetArea) <= 0) {
//         errors.carpetArea = 'Please enter valid carpet area';
//       }
//     }
//     if (step === 3) {
//       if (formData.listingType === 'For Sale' && (!formData.expectedPrice || Number(formData.expectedPrice) <= 0)) {
//         errors.expectedPrice = 'Expected sale price is required';
//       }
//       if (formData.listingType !== 'For Sale' && (!formData.monthlyRent || Number(formData.monthlyRent) <= 0)) {
//         errors.monthlyRent = 'Monthly rent is required';
//       }
//     }
//     setStepErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleNext = () => {
//     if (validateStep(currentStep)) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const downloadJsonSchema = () => {
//     const payload = {
//       ...formData,
//       computedMetrics: {
//         wfhReadinessScore: wfhScore,
//         pricePerSqFt: formData.listingType === 'For Sale' ? pricePerSqFt : null,
//         estimatedMonthlyEmi: loanSummary.emi,
//         submittedAt: new Date().toISOString(),
//       },
//     };
//     const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `zero-briks-listing-${formData.projectName.toLowerCase().replace(/\s+/g, '-') || 'draft'}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // --- SUBMITTED CONFIRMATION VIEW ---
//   if (isSubmitted) {
//     return (
//       <div className="min-h-screen bg-[#FAF7F2] text-[#3A3D3E] py-10 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-3xl mx-auto bg-[#FFFDF9] rounded-3xl shadow-xl border border-[#E8DFD1] overflow-hidden">
//           <div className="bg-gradient-to-r from-[#4E100C] via-[#731A15] to-[#9B7B34] p-8 text-white text-center">
//             <div className="w-16 h-16 bg-white/15 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#E5C16C]/40">
//               <CheckCircle2 className="w-10 h-10 text-[#F6DC96]" />
//             </div>
//             <h1 className="text-2xl sm:text-3xl font-bold">ZEROBRIKS Listing Published!</h1>
//             <p className="text-[#F7E8C8] mt-2 text-sm sm:text-base">
//               Your property at <span className="font-semibold text-white">{formData.projectName || 'Your Residence'}</span> is now live.
//             </p>
//           </div>

//           <div className="p-6 sm:p-8 space-y-6">
//             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//               <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
//                 <span className="text-xs text-[#4A4D4E] block">Listing Type</span>
//                 <span className="font-bold text-[#731A15]">{formData.listingType}</span>
//               </div>
//               <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
//                 <span className="text-xs text-[#4A4D4E] block">Configuration</span>
//                 <span className="font-bold text-[#3A3D3E]">
//                   {formData.configuration === 'Custom' ? formData.customConfig : formData.configuration}
//                 </span>
//               </div>
//               <div className="bg-[#FBF6EC] p-4 rounded-2xl border border-[#DFC99B]">
//                 <span className="text-xs text-[#9B7B34] block">WFH Score</span>
//                 <span className="font-bold text-[#731A15]">{wfhScore}/100</span>
//               </div>
//             </div>

//             <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8DFD1] space-y-2 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Headline Quote:</span>
//                 <span className="font-semibold text-[#731A15]">
//                   {formData.listingType === 'For Sale'
//                     ? `${formatCurrency(formData.expectedPrice)} (${formatCurrency(pricePerSqFt)}/sq.ft)`
//                     : `${formatCurrency(formData.monthlyRent)} / month`}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Property Address:</span>
//                 <span className="font-medium text-[#3A3D3E]">
//                   {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
//                   {formData.locality}, {formData.city}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Est. Loan EMI:</span>
//                 <span className="font-semibold text-[#9B7B34]">{formatCurrency(loanSummary.emi)} / month</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Photos Uploaded:</span>
//                 <span className="font-medium text-[#3A3D3E]">{Object.keys(formData.photos).length} / 7 categories</span>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-3 justify-center pt-2">
//               <button
//                 onClick={() => setShowPreview(true)}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#57120E] transition shadow-sm"
//               >
//                 <Eye className="w-4 h-4" /> View Live Buyer Card
//               </button>
//               <button
//                 onClick={downloadJsonSchema}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4A4D4E] text-white font-semibold hover:bg-[#323435] transition shadow-sm"
//               >
//                 <Download className="w-4 h-4" /> Export Listing JSON
//               </button>
//               <button
//                 onClick={() => {
//                   setIsSubmitted(false);
//                   setCurrentStep(1);
//                 }}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#9B7B34] text-[#731A15] font-semibold hover:bg-[#FBF8F3] transition"
//               >
//                 <RotateCcw className="w-4 h-4" /> Edit Listing
//               </button>
//             </div>
//           </div>
//         </div>

//         {showPreview && (
//           <LivePreviewModal
//             formData={formData}
//             wfhScore={wfhScore}
//             pricePerSqFt={pricePerSqFt}
//             loanSummary={loanSummary}
//             onClose={() => setShowPreview(false)}
//           />
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#FAF7F2] text-[#3A3D3E] font-sans pb-16">
//       {/* TOP HEADER BAR */}
//       <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur border-b border-[#E8DFD1]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#731A15] to-[#9B7B34] flex items-center justify-center text-white shadow-sm">
//               <Building2 className="w-5 h-5" />
//             </div>
//             <div>
//               <span className="font-bold text-[#731A15] text-base sm:text-lg tracking-tight block leading-none">
//                 ZERO <span className="text-[#9B7B34]">BRIKS</span>
//               </span>
//               <span className="text-xs text-[#4A4D4E] hidden sm:inline">
//                 Your Digital Agent. <span className="text-[#731A15] font-medium"></span>
//               </span>
//             </div>
//           </div>

//           <div className="flex items-center gap-3 sm:gap-4">
//             <div className="hidden md:flex items-center gap-1.5 text-xs text-[#4A4D4E] bg-[#FBF8F3] border border-[#E8DFD1] px-3 py-1.5 rounded-full">
//               <Check className="w-3.5 h-3.5 text-[#9B7B34]" />
//               <span>Draft saved {lastSaved}</span>
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowPreview(true)}
//               className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#FBF8F3] text-[#731A15] hover:bg-[#F5EBD6] border border-[#DFC99B] font-semibold text-xs sm:text-sm transition"
//             >
//               <Eye className="w-4 h-4" />
//               <span>Live Listing Preview</span>
//             </button>
//           </div>
//         </div>

//         {/* MOBILE HORIZONTAL STEP BAR (5 STEPS) */}
//         <div className="lg:hidden overflow-x-auto border-t border-[#E8DFD1] bg-[#FFFDF9] px-4 py-2.5 flex items-center gap-2">
//           {STEPS.map((step) => {
//             const active = currentStep === step.id;
//             const completed = currentStep > step.id;
//             return (
//               <button
//                 key={step.id}
//                 onClick={() => setCurrentStep(step.id)}
//                 className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
//                   active
//                     ? 'bg-[#731A15] text-white shadow-sm'
//                     : completed
//                     ? 'bg-[#FBF8F3] text-[#731A15] border border-[#DFC99B]'
//                     : 'bg-[#FAF7F2] text-[#4A4D4E]'
//                 }`}
//               >
//                 <span>{step.id}.</span>
//                 <span>{step.title}</span>
//               </button>
//             );
//           })}
//         </div>
//       </header>

//       {/* MAIN CONTAINER */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
//           {/* LEFT STICKY SIDEBAR */}
//           <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 space-y-5">
//             <div className="bg-[#FFFDF9] rounded-2xl border border-[#E8DFD1] shadow-sm p-4">
//               <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-[#E8DFD1]">
//                 <span className="text-xs font-bold uppercase tracking-wider text-[#4A4D4E]">Listing Progress</span>
//                 <span className="text-xs font-bold text-[#731A15]">{completionPercent}% Complete</span>
//               </div>

//               <nav className="space-y-1">
//                 {STEPS.map((step) => {
//                   const Icon = step.icon;
//                   const isActive = currentStep === step.id;
//                   const isDone = currentStep > step.id;
//                   return (
//                     <button
//                       key={step.id}
//                       type="button"
//                       onClick={() => setCurrentStep(step.id)}
//                       className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition ${
//                         isActive
//                           ? 'bg-[#731A15] text-white shadow-sm'
//                           : isDone
//                           ? 'hover:bg-[#FAF7F2] text-[#3A3D3E]'
//                           : 'hover:bg-[#FAF7F2] text-[#4A4D4E]'
//                       }`}
//                     >
//                       <div
//                         className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
//                           isActive
//                             ? 'bg-white/20 text-white'
//                             : isDone
//                             ? 'bg-[#FBF8F3] text-[#9B7B34] border border-[#DFC99B]'
//                             : 'bg-[#FAF7F2] text-[#4A4D4E]'
//                         }`}
//                       >
//                         {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="text-sm font-semibold truncate">
//                           {step.id}. {step.title}
//                         </div>
//                         <div className={`text-xs truncate ${isActive ? 'text-[#F5E6C8]' : 'text-[#6B6E70]'}`}>
//                           {step.subtitle}
//                         </div>
//                       </div>
//                     </button>
//                   );
//                 })}
//               </nav>
//             </div>

//             {/* Live WFH Score Card */}
//             <div className="bg-gradient-to-br from-[#2D0C0A] via-[#731A15] to-[#9B7B34] rounded-2xl p-5 text-white shadow-md">
//               <div className="flex items-center justify-between mb-3">
//                 <span className="text-xs font-semibold uppercase tracking-wider text-[#F6DC96] flex items-center gap-1.5">
//                   <Wifi className="w-3.5 h-3.5" /> Live WFH Score
//                 </span>
//                 <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white/15 text-[#F6DC96] border border-[#F6DC96]/30">
//                   {wfhScore >= 80 ? 'Remote-Ready Pro' : wfhScore >= 55 ? 'Good Setup' : 'Basic'}
//                 </span>
//               </div>

//               <div className="flex items-baseline gap-2 mb-2">
//                 <span className="text-3xl font-extrabold">{wfhScore}</span>
//                 <span className="text-sm text-[#F5E6C8]">/ 100</span>
//               </div>

//               <div className="w-full h-2 bg-black/25 rounded-full overflow-hidden mb-3">
//                 <div
//                   className="h-full bg-gradient-to-r from-[#C6A14A] to-[#F6DC96] transition-all duration-500"
//                   style={{ width: `${wfhScore}%` }}
//                 />
//               </div>

//               <p className="text-xs text-[#F7E8C8] leading-relaxed">
//                 Listings with WFH scores above 80 receive <span className="text-white font-semibold">2.4x more</span> qualified inquiries.
//               </p>
//             </div>
//           </aside>

//           {/* RIGHT MAIN FORM PANEL */}
//           <div className="lg:col-span-8 xl:col-span-9 space-y-6">
//             <div className="bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-6 sm:p-8">
//               {/* STEP HEADER */}
//               <div className="border-b border-[#E8DFD1] pb-5 mb-6 flex flex-wrap items-center justify-between gap-4">
//                 <div>
//                   <span className="text-xs font-bold uppercase tracking-wider text-[#9B7B34]">
//                     Step {currentStep} of 5
//                   </span>
//                   <h2 className="text-xl sm:text-2xl font-bold text-[#731A15] mt-0.5">
//                     {STEPS[currentStep - 1].title}
//                   </h2>
//                   <p className="text-sm text-[#4A4D4E] mt-0.5">{STEPS[currentStep - 1].subtitle}</p>
//                 </div>
//                 <div className="text-right hidden sm:block">
//                   <span className="text-xs text-[#6B6E70] block">Listing Mode</span>
//                   <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FBF8F3] text-[#731A15] border border-[#DFC99B]">
//                     {formData.listingType} • {formData.propertySubType}
//                   </span>
//                 </div>
//               </div>

//               {/* =====================================================================
//                   STEP 1: BASIC LISTING & PROPERTY ADDRESS (NO OWNER / NO MAP)
//               ====================================================================== */}
//               {currentStep === 1 && (
//                 <div className="space-y-7">
//                   {/* Listing Type Radio Pills */}
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-2.5">
//                       I want to list this property for *
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//                       {['For Sale', 'For Rent / Lease',  'PG or Co-living'].map((type) => (
//                         <button
//                           key={type}
//                           type="button"
//                           onClick={() => updateField('listingType', type)}
//                           className={`py-3 px-4 rounded-xl border text-sm font-semibold transition flex items-center justify-center gap-2 ${
//                             formData.listingType === type
//                               ? 'bg-[#731A15] text-white border-[#731A15] shadow-sm'
//                               : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                           }`}
//                         >
//                           {formData.listingType === type && <Check className="w-4 h-4" />}
//                           <span>{type}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Property Category & Dynamic Sub-Type */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                         Property Category *
//                       </label>
//                       <select
//                         value={formData.propertyCategory}
//                         onChange={(e) => {
//                           const newCat = e.target.value;
//                           updateField('propertyCategory', newCat);
//                           updateField('propertySubType', SUB_TYPES_BY_CATEGORY[newCat][0]);
//                         }}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                       >
//                         {Object.keys(SUB_TYPES_BY_CATEGORY).map((cat) => (
//                           <option key={cat} value={cat}>
//                             {cat}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                         Property Sub-Type *
//                       </label>
//                       <select
//                         value={formData.propertySubType}
//                         onChange={(e) => updateField('propertySubType', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                       >
//                         {(SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || []).map((sub) => (
//                           <option key={sub} value={sub}>
//                             {sub}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   {/* Project & Locality */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E8DFD1]">
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                         Project / Society / Building Name *
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Blue Ridge Township"
//                         value={formData.projectName}
//                         onChange={(e) => updateField('projectName', e.target.value)}
//                         className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                           stepErrors.projectName ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                         }`}
//                       />
//                       {stepErrors.projectName && (
//                         <p className="text-xs text-rose-600 mt-1">{stepErrors.projectName}</p>
//                       )}
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                         Locality / Sector *
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Baner / Hinjawadi"
//                         value={formData.locality}
//                         onChange={(e) => updateField('locality', e.target.value)}
//                         className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                           stepErrors.locality ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                         }`}
//                       />
//                       {stepErrors.locality && (
//                         <p className="text-xs text-rose-600 mt-1">{stepErrors.locality}</p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Property Address */}
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                       Property Address
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Flat / Plot No, Street Name, Area"
//                       value={formData.propertyAddress}
//                       onChange={(e) => updateField('propertyAddress', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                     />
//                   </div>

//                   {/* City, Near Landmark, PIN Code */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">City</label>
//                       <input
//                         type="text"
//                         value={formData.city}
//                         onChange={(e) => updateField('city', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">Near Landmark</label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Near Metro Station"
//                         value={formData.nearLandmark}
//                         onChange={(e) => updateField('nearLandmark', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">PIN Code</label>
//                       <input
//                         type="text"
//                         maxLength={6}
//                         placeholder="411045"
//                         value={formData.pinCode}
//                         onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                       />
//                     </div>
//                   </div>

//                   {/* Floor & Tower Details */}
//                   <div className="pt-3 border-t border-[#E8DFD1]">
//                     <h3 className="text-sm font-bold text-[#731A15] mb-3">Floor & Tower Details</h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">Floor Number</label>
//                         <input
//                           type="text"
//                           placeholder="e.g. 7 (or Ground)"
//                           value={formData.floorNumber}
//                           onChange={(e) => updateField('floorNumber', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Total Floors in Building
//                         </label>
//                         <input
//                           type="number"
//                           placeholder="e.g. 14"
//                           value={formData.totalFloors}
//                           onChange={(e) => updateField('totalFloors', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Wing / Tower Name
//                         </label>
//                         <input
//                           type="text"
//                           placeholder="e.g. Tower B / Wing A"
//                           value={formData.wingName}
//                           onChange={(e) => updateField('wingName', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 2: SPECS & LAYOUT (WITH FURNISHINGS DROPDOWN)
//               ====================================================================== */}
//               {currentStep === 2 && (
//                 <div className="space-y-7">
//                   {/* Configuration */}
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">Configuration / BHK</label>
//                     <div className="flex flex-wrap gap-2.5">
//                       {['1 RK', '1 BHK', '2 BHK', '3 BHK', '4+ BHK', 'Custom'].map((cfg) => (
//                         <button
//                           key={cfg}
//                           type="button"
//                           onClick={() => updateField('configuration', cfg)}
//                           className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
//                             formData.configuration === cfg
//                               ? 'bg-[#731A15] text-white border-[#731A15]'
//                               : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                           }`}
//                         >
//                           {cfg}
//                         </button>
//                       ))}
//                     </div>
//                     {formData.configuration === 'Custom' && (
//                       <input
//                         type="text"
//                         placeholder="Specify custom configuration (e.g. 5 BHK Duplex)"
//                         value={formData.customConfig}
//                         onChange={(e) => updateField('customConfig', e.target.value)}
//                         className="mt-3 w-full sm:w-80 rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                       />
//                     )}
//                   </div>

//                   {/* Area Metrics */}
//                   <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-4">
//                     <div className="flex items-center justify-between">
//                       <span className="text-sm font-bold text-[#731A15]">Area Metrics *</span>
//                       <div className="inline-flex rounded-lg bg-[#EFE0C4] p-0.5 text-xs font-semibold">
//                         {['sq. ft.', 'sq. m.'].map((unit) => (
//                           <button
//                             key={unit}
//                             type="button"
//                             onClick={() => updateField('areaUnit', unit)}
//                             className={`px-3 py-1 rounded-md transition ${
//                               formData.areaUnit === unit ? 'bg-[#731A15] text-white shadow-sm' : 'text-[#3A3D3E]'
//                             }`}
//                           >
//                             {unit}
//                           </button>
//                         ))}
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Carpet Area ({formData.areaUnit}) *
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.carpetArea}
//                           onChange={(e) => updateField('carpetArea', e.target.value)}
//                           className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm ${
//                             stepErrors.carpetArea ? 'border-rose-400' : 'border-[#DDD2C0]'
//                           }`}
//                         />
//                         {stepErrors.carpetArea && (
//                           <p className="text-xs text-rose-600 mt-1">{stepErrors.carpetArea}</p>
//                         )}
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Built-up Area ({formData.areaUnit})
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.builtUpArea}
//                           onChange={(e) => updateField('builtUpArea', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Super Built-up ({formData.areaUnit})
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.superBuiltUpArea}
//                           onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   {/* Room Breakdown */}
//                   <div className="space-y-4">
//                     <label className="block text-sm font-bold text-[#731A15]">Room Breakdown</label>
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                       {[
//                         { key: 'bedrooms', label: 'Bedrooms' },
//                         { key: 'bathrooms', label: 'Bathrooms' },
//                         { key: 'balconies', label: 'Balconies' },
//                       ].map((room) => (
//                         <div
//                           key={room.key}
//                           className="flex items-center justify-between p-3.5 rounded-xl border border-[#E8DFD1] bg-white"
//                         >
//                           <span className="text-sm font-semibold text-[#3A3D3E]">{room.label}</span>
//                           <div className="flex items-center gap-3">
//                             <button
//                               type="button"
//                               onClick={() => updateField(room.key, Math.max(0, formData[room.key] - 1))}
//                               className="w-8 h-8 rounded-lg bg-[#FAF7F2] hover:bg-[#EFE0C4] flex items-center justify-center text-[#3A3D3E]"
//                             >
//                               <Minus className="w-4 h-4" />
//                             </button>
//                             <span className="w-5 text-center font-bold text-sm">{formData[room.key]}</span>
//                             <button
//                               type="button"
//                               onClick={() => updateField(room.key, formData[room.key] + 1)}
//                               className="w-8 h-8 rounded-lg bg-[#FBF8F3] hover:bg-[#EFE0C4] text-[#731A15] flex items-center justify-center"
//                             >
//                               <Plus className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="flex flex-wrap gap-3 pt-1">
//                       {[
//                         { key: 'servantRoom', label: 'Servant Room' },
//                         { key: 'studyRoom', label: 'Study / Home Office Room' },
//                         { key: 'poojaRoom', label: 'Pooja Room' },
//                       ].map((extra) => (
//                         <button
//                           key={extra.key}
//                           type="button"
//                           onClick={() => updateField(extra.key, !formData[extra.key])}
//                           className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 transition ${
//                             formData[extra.key]
//                               ? 'bg-[#FBF8F3] border-[#9B7B34] text-[#731A15]'
//                               : 'bg-white border-[#E8DFD1] text-[#4A4D4E] hover:bg-[#FAF7F2]'
//                           }`}
//                         >
//                           <Check className={`w-3.5 h-3.5 ${formData[extra.key] ? 'opacity-100 text-[#9B7B34]' : 'opacity-25'}`} />
//                           <span>{extra.label}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Furnishing Status + Dropdown for Included Furnishings & Appliances */}
//                   <div className="space-y-3">
//                     <label className="block text-sm font-bold text-[#731A15]">Furnishing Status</label>
//                     <div className="grid grid-cols-3 gap-3">
//                       {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((status) => (
//                         <button
//                           key={status}
//                           type="button"
//                           onClick={() => updateField('furnishingStatus', status)}
//                           className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
//                             formData.furnishingStatus === status
//                               ? 'bg-[#731A15] text-white border-[#731A15]'
//                               : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                           }`}
//                         >
//                           {status}
//                         </button>
//                       ))}
//                     </div>

//                     {formData.furnishingStatus !== 'Unfurnished' && (
//                       <div className="bg-[#FBF8F3] border border-[#DFC99B] rounded-2xl p-4 mt-3 space-y-3">
//                         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//                           <label
//                             htmlFor="furnishing-dropdown"
//                             className="text-xs font-bold uppercase tracking-wider text-[#731A15]"
//                           >
//                             Included Furnishings & Appliances
//                           </label>
//                           <select
//                             id="furnishing-dropdown"
//                             value={formData.selectedFurnishingDropdown}
//                             onChange={(e) => handleAddFurnishingFromDropdown(e.target.value)}
//                             className="w-full sm:w-72 rounded-xl border border-[#9B7B34] bg-white px-3.5 py-2.5 text-sm font-medium text-[#3A3D3E] focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                           >
//                             <option value="" disabled>
//                               Select item to include...
//                             </option>
//                             {FURNISHING_ITEMS.map((item) => (
//                               <option key={item} value={item}>
//                                 {item} {formData.furnishingItems.includes(item) ? '(Included)' : ''}
//                               </option>
//                             ))}
//                           </select>
//                         </div>

//                         {/* Selected items chips with remove option */}
//                         <div className="flex flex-wrap gap-2 pt-1">
//                           {formData.furnishingItems.map((item) => (
//                             <span
//                               key={item}
//                               className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DFC99B] text-xs font-semibold text-[#731A15]"
//                             >
//                               <span>{item}</span>
//                               <button
//                                 type="button"
//                                 onClick={() => toggleArrayItem('furnishingItems', item)}
//                                 className="text-[#9B7B34] hover:text-[#731A15]"
//                                 title={`Remove ${item}`}
//                               >
//                                 <X className="w-3 h-3" />
//                               </button>
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   {/* Age, Possession, Facing & View */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E8DFD1]">
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">Age of Construction</label>
//                       <select
//                         value={formData.propertyAge}
//                         onChange={(e) => updateField('propertyAge', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['0–1 yr', '1–5 yrs', '5–10 yrs', '10+ yrs'].map((age) => (
//                           <option key={age} value={age}>
//                             {age}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">Possession Status</label>
//                       <select
//                         value={formData.possessionStatus}
//                         onChange={(e) => updateField('possessionStatus', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         <option value="Ready to Move">Ready to Move</option>
//                         <option value="Under Construction">Under Construction</option>
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">Available From</label>
//                       <input
//                         type="date"
//                         value={formData.availableFrom}
//                         onChange={(e) => updateField('availableFrom', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5 flex items-center gap-1">
//                         <Compass className="w-3.5 h-3.5 text-[#9B7B34]" /> Main Entrance Facing
//                       </label>
//                       <select
//                         value={formData.entranceFacing}
//                         onChange={(e) => updateField('entranceFacing', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West'].map(
//                           (dir) => (
//                             <option key={dir} value={dir}>
//                               {dir}
//                             </option>
//                           )
//                         )}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                         Overlooking / Balcony View
//                       </label>
//                       <div className="flex flex-wrap gap-1.5">
//                         {OVERLOOKING_OPTIONS.map((view) => {
//                           const selected = formData.overlooking.includes(view);
//                           return (
//                             <button
//                               key={view}
//                               type="button"
//                               onClick={() => toggleArrayItem('overlooking', view)}
//                               className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
//                                 selected
//                                   ? 'bg-[#731A15] text-white border-[#731A15]'
//                                   : 'bg-white text-[#4A4D4E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                               }`}
//                             >
//                               {view}
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Parking & EV */}
//                   <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] space-y-3">
//                     <span className="text-sm font-bold text-[#731A15] flex items-center gap-2">
//                       <Car className="w-4 h-4 text-[#9B7B34]" /> Parking & EV Infrastructure
//                     </span>
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                       <div>
//                         <label className="block text-xs text-[#4A4D4E] mb-1">Covered Car Slots</label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.coveredCarParking}
//                           onChange={(e) => updateField('coveredCarParking', Number(e.target.value))}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs text-[#4A4D4E] mb-1">Covered Bike Slots</label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.coveredBikeParking}
//                           onChange={(e) => updateField('coveredBikeParking', Number(e.target.value))}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs text-[#4A4D4E] mb-1">Open Parking Slots</label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.openParking}
//                           onChange={(e) => updateField('openParking', Number(e.target.value))}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                         />
//                       </div>
//                     </div>

//                     <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={formData.evCharging}
//                         onChange={(e) => updateField('evCharging', e.target.checked)}
//                         className="w-4 h-4 rounded text-[#731A15]"
//                       />
//                       <span className="text-sm font-medium text-[#3A3D3E]">
//                         Dedicated EV Charging Point Available in Parking Slot
//                       </span>
//                     </label>
//                   </div>
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 3: PRICING & LOAN BUILDER (NO OWNERSHIP TYPE)
//               ====================================================================== */}
//               {currentStep === 3 && (
//                 <div className="space-y-7">
//                   {formData.listingType === 'For Sale' ? (
//                     <>
//                       <div className="bg-[#FBF8F3] border border-[#DFC99B] rounded-2xl p-5 space-y-4">
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
//                           <div>
//                             <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                               Expected Sale Price (₹) *
//                             </label>
//                             <input
//                               type="number"
//                               value={formData.expectedPrice}
//                               onChange={(e) => {
//                                 const val = e.target.value;
//                                 updateField('expectedPrice', val);
//                                 updateField('loanAmount', String(Math.round(Number(val || 0) * 0.7)));
//                               }}
//                               className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
//                                 stepErrors.expectedPrice ? 'border-rose-400' : 'border-[#DDD2C0]'
//                               }`}
//                             />
//                             <span className="text-xs font-semibold text-[#731A15] mt-1 block">
//                               Formatted: {formatCurrency(formData.expectedPrice)}
//                             </span>
//                             {stepErrors.expectedPrice && (
//                               <p className="text-xs text-rose-600 mt-1">{stepErrors.expectedPrice}</p>
//                             )}
//                           </div>

//                           <div className="bg-white p-4 rounded-xl border border-[#E8DFD1] flex items-center justify-between">
//                             <div>
//                               <span className="text-xs text-[#6B6E70] block">Auto-Calculated Rate</span>
//                               <span className="text-lg font-extrabold text-[#731A15]">
//                                 ₹{pricePerSqFt.toLocaleString('en-IN')} <span className="text-xs font-normal text-[#4A4D4E]">/ sq. ft.</span>
//                               </span>
//                             </div>
//                             <label className="flex items-center gap-2 cursor-pointer">
//                               <input
//                                 type="checkbox"
//                                 checked={formData.priceNegotiable}
//                                 onChange={(e) => updateField('priceNegotiable', e.target.checked)}
//                                 className="w-4 h-4 rounded text-[#731A15]"
//                               />
//                               <span className="text-xs font-semibold text-[#3A3D3E]">Negotiable</span>
//                             </label>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                             Society Maintenance Charges (₹)
//                           </label>
//                           <div className="flex gap-2">
//                             <input
//                               type="number"
//                               value={formData.maintenanceAmount}
//                               onChange={(e) => updateField('maintenanceAmount', e.target.value)}
//                               className="flex-1 rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                             />
//                             <select
//                               value={formData.maintenanceFrequency}
//                               onChange={(e) => updateField('maintenanceFrequency', e.target.value)}
//                               className="rounded-xl border border-[#DDD2C0] bg-white px-3 py-2.5 text-sm"
//                             >
//                               <option value="Monthly">Monthly</option>
//                               <option value="Annual">Annual</option>
//                             </select>
//                           </div>
//                         </div>

//                         <div className="flex flex-col justify-center gap-2.5 pt-2">
//                           <label className="flex items-center gap-2 text-sm text-[#3A3D3E] cursor-pointer">
//                             <input
//                               type="checkbox"
//                               checked={formData.clubMembershipIncluded}
//                               onChange={(e) => updateField('clubMembershipIncluded', e.target.checked)}
//                               className="rounded text-[#731A15]"
//                             />
//                             <span>Club Membership Included in Price</span>
//                           </label>
//                           <label className="flex items-center gap-2 text-sm text-[#3A3D3E] cursor-pointer">
//                             <input
//                               type="checkbox"
//                               checked={formData.parkingChargesIncluded}
//                               onChange={(e) => updateField('parkingChargesIncluded', e.target.checked)}
//                               className="rounded text-[#731A15]"
//                             />
//                             <span>Covered Parking Included in Price</span>
//                           </label>
//                         </div>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                         <div>
//                           <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                             Expected Monthly Rent (₹) *
//                           </label>
//                           <input
//                             type="number"
//                             value={formData.monthlyRent}
//                             onChange={(e) => {
//                               const rent = e.target.value;
//                               updateField('monthlyRent', rent);
//                               updateField(
//                                 'securityDepositAmount',
//                                 String(Number(rent || 0) * formData.securityDepositMonths)
//                               );
//                             }}
//                             className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
//                               stepErrors.monthlyRent ? 'border-rose-400' : 'border-[#DDD2C0]'
//                             }`}
//                           />
//                           {stepErrors.monthlyRent && (
//                             <p className="text-xs text-rose-600 mt-1">{stepErrors.monthlyRent}</p>
//                           )}
//                         </div>

//                         <div>
//                           <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                             Maintenance Charges
//                           </label>
//                           <div className="flex gap-2">
//                             <select
//                               value={formData.rentMaintenanceType}
//                               onChange={(e) => updateField('rentMaintenanceType', e.target.value)}
//                               className="rounded-xl border border-[#DDD2C0] bg-white px-3 py-3 text-sm font-medium"
//                             >
//                               <option value="Included">Included in Rent</option>
//                               <option value="Extra">Extra Monthly</option>
//                             </select>
//                             {formData.rentMaintenanceType === 'Extra' && (
//                               <input
//                                 type="number"
//                                 placeholder="₹ / month"
//                                 value={formData.rentMaintenanceAmount}
//                                 onChange={(e) => updateField('rentMaintenanceAmount', e.target.value)}
//                                 className="flex-1 rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-3 text-sm"
//                               />
//                             )}
//                           </div>
//                         </div>
//                       </div>

//                       <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Security Deposit (Months of Rent)
//                           </label>
//                           <div className="flex gap-2">
//                             {[1, 2, 3, 6, 10].map((m) => (
//                               <button
//                                 key={m}
//                                 type="button"
//                                 onClick={() => {
//                                   updateField('securityDepositMonths', m);
//                                   updateField('securityDepositAmount', String(Number(formData.monthlyRent || 0) * m));
//                                 }}
//                                 className={`flex-1 py-2 rounded-lg text-xs font-bold border ${
//                                   formData.securityDepositMonths === m
//                                     ? 'bg-[#731A15] text-white border-[#731A15]'
//                                     : 'bg-white text-[#3A3D3E] border-[#E8DFD1]'
//                                 }`}
//                               >
//                                 {m}M
//                               </button>
//                             ))}
//                           </div>
//                         </div>

//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Total Security Deposit Amount (₹)
//                           </label>
//                           <input
//                             type="number"
//                             value={formData.securityDepositAmount}
//                             onChange={(e) => updateField('securityDepositAmount', e.target.value)}
//                             className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2 text-sm font-bold"
//                           />
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Lock-in Period (Months)
//                           </label>
//                           <input
//                             type="number"
//                             min="0"
//                             value={formData.lockInMonths}
//                             onChange={(e) => updateField('lockInMonths', e.target.value)}
//                             className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Notice Period (Months)
//                           </label>
//                           <input
//                             type="number"
//                             min="0"
//                             value={formData.noticePeriodMonths}
//                             onChange={(e) => updateField('noticePeriodMonths', e.target.value)}
//                             className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                           />
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">Preferred Tenants</label>
//                         <div className="flex flex-wrap gap-2.5">
//                           {['Family', 'Bachelors (Male)', 'Bachelors (Female)', 'Company Lease', 'Anyone'].map(
//                             (tenant) => {
//                               const active = formData.preferredTenants.includes(tenant);
//                               return (
//                                 <button
//                                   key={tenant}
//                                   type="button"
//                                   onClick={() => toggleArrayItem('preferredTenants', tenant)}
//                                   className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
//                                     active
//                                       ? 'bg-[#731A15] text-white border-[#731A15]'
//                                       : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                                   }`}
//                                 >
//                                   {tenant}
//                                 </button>
//                               );
//                             }
//                           )}
//                         </div>
//                       </div>
//                     </>
//                   )}

//                   {/* LOAN BUILDER SECTION */}
//                   <div className="pt-5 border-t border-[#E8DFD1]">
//                     </div>
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 4: AMENITIES & INSIGHTS (NO SUNLIGHT / NO VISITOR LIFESTYLE /
//                   NO DIET / NO UTILITY & RUNNING COST; ADDS NEAR SCHOOL & NEAR BANK)
//               ====================================================================== */}
//               {currentStep === 4 && (
//                 <div className="space-y-8">
//                   {/* Utilities & Power Backup */}
//                   <div className="space-y-4">
//                     <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34]">
//                       Utilities & Power Backup
//                     </h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                       <div>
//                         <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                           Power Backup (Boosts WFH Score)
//                         </label>
//                         <div className="grid grid-cols-3 gap-2">
//                           {['None', 'Partial', '100% Full'].map((pb) => (
//                             <button
//                               key={pb}
//                               type="button"
//                               onClick={() => updateField('powerBackup', pb)}
//                               className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
//                                 formData.powerBackup === pb
//                                   ? 'bg-[#731A15] text-white border-[#731A15]'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1]'
//                               }`}
//                             >
//                               {pb}
//                             </button>
//                           ))}
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">Water Supply Source</label>
//                         <div className="grid grid-cols-3 gap-2">
//                           {['Municipal', 'Borewell', 'Both'].map((ws) => (
//                             <button
//                               key={ws}
//                               type="button"
//                               onClick={() => updateField('waterSupply', ws)}
//                               className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
//                                 formData.waterSupply === ws
//                                   ? 'bg-[#731A15] text-white border-[#731A15]'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1]'
//                               }`}
//                             >
//                               {ws}
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     </div>

//                     <label className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={formData.pipedGas}
//                         onChange={(e) => updateField('pipedGas', e.target.checked)}
//                         className="w-4 h-4 rounded text-[#731A15]"
//                       />
//                       <span className="text-sm font-semibold text-[#3A3D3E]">
//                         Piped Gas Connection Installed
//                       </span>
//                     </label>
//                   </div>

//                   {/* Security & Access */}
//                   <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
//                     <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34] flex items-center gap-1.5">
//                       <Shield className="w-4 h-4 text-[#731A15]" /> Security & Access Control
//                     </h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//                       {SECURITY_OPTIONS.map((sec) => {
//                         const checked = formData.securityFeatures.includes(sec);
//                         return (
//                           <button
//                             key={sec}
//                             type="button"
//                             onClick={() => toggleArrayItem('securityFeatures', sec)}
//                             className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
//                               checked
//                                 ? 'bg-[#FBF8F3] border-[#9B7B34] text-[#731A15]'
//                                 : 'bg-white border-[#E8DFD1] text-[#4A4D4E] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             <CheckCircle2
//                               className={`w-4 h-4 shrink-0 ${checked ? 'text-[#9B7B34]' : 'text-[#D6CFC2]'}`}
//                             />
//                             <span>{sec}</span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Lifestyle & Society Amenities */}
//                   <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
//                     <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34]">
//                       Lifestyle & Society Amenities
//                     </h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//                       {LIFESTYLE_OPTIONS.map((item) => {
//                         const checked = formData.lifestyleFeatures.includes(item);
//                         return (
//                           <button
//                             key={item}
//                             type="button"
//                             onClick={() => toggleArrayItem('lifestyleFeatures', item)}
//                             className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
//                               checked
//                                 ? 'bg-[#FBF8F3] border-[#9B7B34] text-[#731A15]'
//                                 : 'bg-white border-[#E8DFD1] text-[#4A4D4E] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             <CheckCircle2
//                               className={`w-4 h-4 shrink-0 ${checked ? 'text-[#9B7B34]' : 'text-[#D6CFC2]'}`}
//                             />
//                             <span>{item}</span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* WFH Readiness */}
//                   <div className="bg-[#FBF8F3] border border-[#DFC99B] rounded-2xl p-5 space-y-4 pt-4">
//                     <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1] pb-3">
//                       <div>
//                         <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9B7B34]">
//                           <Wifi className="w-3.5 h-3.5" /> WFH Readiness
//                         </span>
//                         <h3 className="text-base font-bold text-[#731A15] mt-0.5">
//                           Work-From-Home Setup
//                         </h3>
//                       </div>
//                       <span className="px-3 py-1 rounded-xl bg-[#731A15] text-white text-sm font-extrabold">
//                         {wfhScore}/100
//                       </span>
//                     </div>

//                     <div className="flex flex-wrap gap-2">
//                       {FIBER_PROVIDERS.map((isp) => {
//                         const selected = formData.fiberProviders.includes(isp);
//                         return (
//                           <button
//                             key={isp}
//                             type="button"
//                             onClick={() => toggleArrayItem('fiberProviders', isp)}
//                             className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
//                               selected
//                                 ? 'bg-[#731A15] text-white border-[#731A15]'
//                                 : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             {isp}
//                           </button>
//                         );
//                       })}
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
//                       <div>
//                         <label className="block text-xs font-bold text-[#3A3D3E] mb-1.5">
//                           Mobile Signal Strength
//                         </label>
//                         <div className="grid grid-cols-3 gap-2">
//                           {['Poor', 'Average', 'Strong'].map((sig) => (
//                             <button
//                               key={sig}
//                               type="button"
//                               onClick={() => updateField('mobileSignal', sig)}
//                               className={`py-2 rounded-xl text-xs font-semibold border ${
//                                 formData.mobileSignal === sig
//                                   ? 'bg-[#9B7B34] text-white border-[#9B7B34]'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1]'
//                               }`}
//                             >
//                               {sig}
//                             </button>
//                           ))}
//                         </div>
//                       </div>

//                       <label className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8DFD1] cursor-pointer">
//                         <input
//                           type="checkbox"
//                           checked={formData.dedicatedWorkNook}
//                           onChange={(e) => updateField('dedicatedWorkNook', e.target.checked)}
//                           className="w-4 h-4 rounded text-[#731A15]"
//                         />
//                         <span className="text-xs font-semibold text-[#3A3D3E]">
//                           Dedicated Quiet Work Nook / Study Desk Space
//                         </span>
//                       </label>
//                     </div>
//                   </div>

//                   {/* Ventilation, Noise & Pet Policy (no sunlight, no visitor lifestyle, no diet) */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E8DFD1]">
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                         Cross-Ventilation Rating
//                       </label>
//                       <select
//                         value={formData.crossVentilation}
//                         onChange={(e) => updateField('crossVentilation', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['High', 'Moderate', 'Low'].map((v) => (
//                           <option key={v} value={v}>
//                             {v}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5 flex items-center gap-1">
//                         <Volume2 className="w-3.5 h-3.5 text-[#9B7B34]" /> Ambient Noise Level
//                       </label>
//                       <select
//                         value={formData.ambientNoise}
//                         onChange={(e) => updateField('ambientNoise', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['Quiet Residential', 'Moderate Traffic', 'Lively Main Road'].map((n) => (
//                           <option key={n} value={n}>
//                             {n}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5 flex items-center gap-1">
//                         <PawPrint className="w-3.5 h-3.5 text-[#9B7B34]" /> Pet-Friendly Policy
//                       </label>
//                       <select
//                         value={formData.petPolicy}
//                         onChange={(e) => updateField('petPolicy', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['Dogs & Cats Allowed', 'Small Pets Only', 'No Pets'].map((p) => (
//                           <option key={p} value={p}>
//                             {p}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   {/* Neighborhood Micro-Insights (includes Near School & Near Bank; no utility/running cost) */}
//                   <div className="space-y-4 pt-4 border-t border-[#E8DFD1]">
//                     <h3 className="text-base font-bold text-[#731A15] flex items-center gap-2">
//                       <Heart className="w-4 h-4 text-[#9B7B34]" />
//                       Neighborhood Micro-Insights
//                     </h3>

//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                       {[
//                         { key: 'walkMetroMins', label: 'Near Metro / Transit', icon: Train },
//                         { key: 'walkGroceryMins', label: 'Near Grocery Store', icon: ShoppingBag },
//                         { key: 'walkParkMins', label: 'Near Public Park', icon: Trees },
//                         { key: 'walkHospitalMins', label: 'Near Hospital', icon: Stethoscope },
//                         { key: 'walkSchoolMins', label: 'Near School', icon: School },
//                         { key: 'walkBankMins', label: 'Near Bank', icon: Landmark },
//                       ].map((item) => {
//                         const Icon = item.icon;
//                         return (
//                           <div key={item.key} className="p-3 rounded-xl border border-[#E8DFD1] bg-white">
//                             <span className="text-xs font-semibold text-[#3A3D3E] flex items-center gap-1.5 mb-1.5">
//                               <Icon className="w-3.5 h-3.5 text-[#9B7B34]" /> {item.label}
//                             </span>
//                             <div className="flex items-center gap-1.5">
//                               <input
//                                 type="number"
//                                 min="1"
//                                 value={formData[item.key]}
//                                 onChange={(e) => updateField(item.key, e.target.value)}
//                                 className="w-16 rounded-lg border border-[#DDD2C0] px-2.5 py-1 text-sm font-bold"
//                               />
//                               <span className="text-xs text-[#4A4D4E]">mins walk</span>
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     <div>
//                       <label className="block text-xs font-bold text-[#3A3D3E] mb-1.5">
//                         Property Highlight Note
//                       </label>
//                       <textarea
//                         rows={3}
//                         placeholder="Share daily-life highlights about this property and neighborhood..."
//                         value={formData.ownerPersonalNote}
//                         onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
//                         className="w-full rounded-2xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 5: MEDIA & PUBLISH (NO VERIFIED BADGE / NO DOC UPLOAD)
//               ====================================================================== */}
//               {currentStep === 5 && (
//                 <div className="space-y-8">
//                   <div className="space-y-4">
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <div>
//                         <h3 className="text-base font-bold text-[#731A15]">Categorized Property Photos</h3>
//                         <p className="text-xs text-[#4A4D4E]">
//                           Clear photos across rooms and views help buyers and tenants decide faster.
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={handleLoadSamplePhotos}
//                         className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FBF8F3] text-[#731A15] hover:bg-[#EFE0C4] text-xs font-semibold border border-[#DFC99B] transition"
//                       >
//                         <Sparkles className="w-3.5 h-3.5 text-[#9B7B34]" /> Auto-Fill Sample Photos
//                       </button>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                       {PHOTO_CATEGORIES.map((cat) => {
//                         const uploaded = formData.photos[cat.key];
//                         return (
//                           <div
//                             key={cat.key}
//                             className="group relative rounded-2xl border-2 border-dashed border-[#DFC99B] hover:border-[#731A15] bg-[#FAF7F2] overflow-hidden transition"
//                           >
//                             {uploaded ? (
//                               <div className="relative h-40">
//                                 <img
//                                   src={uploaded.url}
//                                   alt={cat.label}
//                                   className="w-full h-full object-cover"
//                                 />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-between p-3">
//                                   <div className="flex justify-between items-center">
//                                     <span className="px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs font-semibold">
//                                       {cat.label}
//                                     </span>
//                                     <button
//                                       type="button"
//                                       onClick={() => {
//                                         const copy = { ...formData.photos };
//                                         delete copy[cat.key];
//                                         updateField('photos', copy);
//                                       }}
//                                       className="p-1.5 rounded-lg bg-[#731A15] text-white hover:bg-[#57120E]"
//                                       title="Remove photo"
//                                     >
//                                       <X className="w-3.5 h-3.5" />
//                                     </button>
//                                   </div>
//                                   <span className="text-[11px] text-[#F6DC96] font-medium truncate">
//                                     ✓ {uploaded.name}
//                                   </span>
//                                 </div>
//                               </div>
//                             ) : (
//                               <label className="h-40 flex flex-col items-center justify-center p-4 text-center cursor-pointer">
//                                 <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-[#E8DFD1] flex items-center justify-center text-[#731A15] mb-2 group-hover:scale-105 transition">
//                                   <Upload className="w-5 h-5" />
//                                 </div>
//                                 <span className="text-xs font-bold text-[#3A3D3E]">{cat.label}</span>
//                                 <span className="text-[11px] text-[#6B6E70] mt-0.5">Click to upload JPG/PNG</span>
//                                 <input
//                                   type="file"
//                                   accept="image/*"
//                                   onChange={(e) => handlePhotoUpload(cat.key, e.target.files?.[0])}
//                                   className="hidden"
//                                 />
//                               </label>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   <div className="pt-4 border-t border-[#E8DFD1]">
//                     <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5 flex items-center gap-2">
//                       <Video className="w-4 h-4 text-[#9B7B34]" />
//                       Video Walkthrough / 360° Virtual Tour Link (Optional)
//                     </label>
//                     <input
//                       type="url"
//                       placeholder="https://youtube.com/watch?v=... or virtual tour link"
//                       value={formData.videoTourUrl}
//                       onChange={(e) => updateField('videoTourUrl', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* WIZARD FOOTER NAVIGATION (5 STEPS) */}
//               <div className="mt-8 pt-6 border-t border-[#E8DFD1] flex items-center justify-between gap-4">
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentStep === 1}
//                   className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DDD2C0] text-[#3A3D3E] font-semibold text-sm hover:bg-[#FAF7F2] disabled:opacity-40 disabled:pointer-events-none transition"
//                 >
//                   <ChevronLeft className="w-4 h-4" />
//                   <span>Previous</span>
//                 </button>

//                 <div className="flex items-center gap-3">
//                   {currentStep < 5 ? (
//                     <button
//                       type="button"
//                       onClick={handleNext}
//                       className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#731A15] text-white font-semibold text-sm hover:bg-[#57120E] shadow-sm transition"
//                     >
//                       <span>Save & Continue</span>
//                       <ChevronRight className="w-4 h-4" />
//                     </button>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={handleFinalSubmit}
//                       className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#731A15] text-white font-bold text-sm hover:bg-[#57120E] shadow-md transition"
//                     >
//                       <CheckCircle2 className="w-4 h-4 text-[#F6DC96]" />
//                       <span>Publish Property Listing</span>
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* LIVE LISTING PREVIEW MODAL */}
//       {showPreview && (
//         <LivePreviewModal
//           formData={formData}
//           wfhScore={wfhScore}
//           pricePerSqFt={pricePerSqFt}
//           loanSummary={loanSummary}
//           onClose={() => setShowPreview(false)}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================================
// // LIVE LISTING PREVIEW MODAL COMPONENT
// // ============================================================================
// function LivePreviewModal({ formData, wfhScore, pricePerSqFt, loanSummary, onClose }) {
//   const firstPhoto =
//     Object.values(formData.photos)[0]?.url ||
//     'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';

//   const configLabel =
//     formData.configuration === 'Custom' ? formData.customConfig || 'Custom' : formData.configuration;

//   return (
//     <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
//       <div className="bg-[#FFFDF9] w-full max-w-4xl rounded-3xl shadow-2xl border border-[#E8DFD1] overflow-hidden my-8">
//         <div className="bg-[#4E100C] text-white px-6 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-2.5">
//             <Eye className="w-4 h-4 text-[#F6DC96]" />
//             <span className="text-sm font-bold">ZERO BRIKS — Live Listing Preview</span>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>

//         <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-8 space-y-6">
//           <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#FAF7F2]">
//             <img src={firstPhoto} alt="Property Cover" className="w-full h-full object-cover" />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

//             <div className="absolute top-4 left-4 flex flex-wrap gap-2">
//               <span className="px-3 py-1 rounded-full bg-[#731A15] text-white text-xs font-bold shadow">
//                 {formData.listingType}
//               </span>
//               <span className="px-3 py-1 rounded-full bg-black/75 text-[#F6DC96] border border-[#C6A14A]/40 text-xs font-bold shadow flex items-center gap-1">
//                 <Wifi className="w-3.5 h-3.5" /> WFH Score: {wfhScore}/100
//               </span>
//             </div>

//             <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 text-white">
//               <div>
//                 <h2 className="text-xl sm:text-2xl font-extrabold text-white">
//                   {configLabel} {formData.propertySubType} in {formData.projectName || 'Your Society'}
//                 </h2>
//                 <p className="text-xs sm:text-sm text-[#F7E8C8] flex items-center gap-1 mt-1">
//                   <MapPin className="w-3.5 h-3.5 text-[#F6DC96]" />
//                   {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
//                   {formData.locality || 'Locality'}, {formData.city}
//                   {formData.nearLandmark ? ` • Near ${formData.nearLandmark}` : ''}
//                 </p>
//               </div>

//               <div className="bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2.5 rounded-2xl text-right">
//                 <span className="text-xl sm:text-2xl font-extrabold block leading-none">
//                   {formData.listingType === 'For Sale'
//                     ? formatCurrency(formData.expectedPrice)
//                     : `${formatCurrency(formData.monthlyRent)}/mo`}
//                 </span>
//                 <span className="text-[11px] text-[#F7E8C8] mt-1 block">
//                   {formData.listingType === 'For Sale'
//                     ? `₹${pricePerSqFt.toLocaleString('en-IN')}/sq.ft • Est. EMI ${formatCurrency(loanSummary.emi)}/mo`
//                     : `Deposit: ${formatCurrency(formData.securityDepositAmount)}`}
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Carpet Area</span>
//               <span className="font-bold text-[#3A3D3E]">
//                 {formData.carpetArea} {formData.areaUnit}
//               </span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Furnishing</span>
//               <span className="font-bold text-[#3A3D3E]">{formData.furnishingStatus}</span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Entrance Facing</span>
//               <span className="font-bold text-[#3A3D3E]">{formData.entranceFacing}</span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Parking</span>
//               <span className="font-bold text-[#3A3D3E]">
//                 {formData.coveredCarParking} Car {formData.evCharging ? '(EV Ready)' : ''}
//               </span>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//             <div className="rounded-2xl border border-[#DFC99B] bg-[#FBF8F3] p-5 space-y-3">
//               <h4 className="text-sm font-bold text-[#731A15]">WFH, Furnishings & Lifestyle</h4>
//               <div className="flex flex-wrap gap-2 text-xs">
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   ISP: {formData.fiberProviders.join(', ') || 'Standard'}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   Signal: {formData.mobileSignal}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   {formData.ambientNoise}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   {formData.petPolicy}
//                 </span>
//               </div>
//               {formData.furnishingStatus !== 'Unfurnished' && formData.furnishingItems.length > 0 && (
//                 <p className="text-xs text-[#4A4D4E] pt-1">
//                   <strong className="text-[#731A15]">Furnishings:</strong> {formData.furnishingItems.join(', ')}
//                 </p>
//               )}
//             </div>

//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-5 space-y-3">
//               <h4 className="text-sm font-bold text-[#731A15]">Neighborhood & Highlights</h4>
//               <p className="text-xs text-[#3A3D3E] italic leading-relaxed">
//                 “{formData.ownerPersonalNote || 'Convenient neighborhood connectivity.'}”
//               </p>
//               <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-[#731A15] pt-1">
//                 <span>Metro: {formData.walkMetroMins}m</span>
//                 <span>Grocery: {formData.walkGroceryMins}m</span>
//                 <span>Park: {formData.walkParkMins}m</span>
//                 <span>School: {formData.walkSchoolMins}m</span>
//                 <span>Bank: {formData.walkBankMins}m</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-end">
//             <button
//               onClick={onClose}
//               className="px-5 py-2.5 rounded-xl bg-[#731A15] hover:bg-[#57120E] text-white font-bold text-xs sm:text-sm transition"
//             >
//               Back to Form Editor
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }






// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   Building2, MapPin, LayoutGrid, IndianRupee, Sparkles, Camera,
//   CheckCircle2, ChevronRight, ChevronLeft, Eye, Wifi,
//   Volume2, PawPrint, Upload, Plus, Minus,
//   Car, Compass, Trees, Shield,
//   Heart, X, Download, Check, Train, ShoppingBag, Stethoscope,
//   Video, RotateCcw, School, Landmark
// } from 'lucide-react';

// // --- CONSTANTS & OPTIONS (5 STEPS) ---
// const STEPS = [
//   { id: 1, title: 'Basic Information', subtitle: 'Type, property address & floor', icon: MapPin },
//   {
//     id: 2,
//     title: 'Property Configuration & Specifications',
//     subtitle: 'Specify your property configuration, area, room details and furnishing status.',
//     icon: LayoutGrid,
//   },
//   { id: 3, title: 'Pricing & Loan Builder', subtitle: 'Financials & EMI builder', icon: IndianRupee },
//   {
//     id: 4,
//     title: 'Amenities & Insights',
//     subtitle: 'Society & neighborhood • Amenities & Facilities — Select available property amenities, utilities, security features and neighborhood facilities.',
//     icon: Sparkles,
//   },
//   { id: 5, title: 'Media & Publish', subtitle: 'Photos, video & go live', icon: Camera },
// ];

// const SUB_TYPES_BY_CATEGORY = {
//   Residential: ['Flat / Apartment', 'Independent House', 'Villa', 'Builder Floor', 'Studio', 'Penthouse'],
//   Commercial: ['Office Space', 'Retail Shop', 'Showroom', 'Co-working Space'],
//   Industrial: ['Warehouse', 'Industrial Shed', 'Factory'],
//   'Land / Plot': ['Residential Plot', 'Commercial Land', 'Agricultural Land'],
// };

// const AGE_OF_PROPERTY_OPTIONS = [
//   'New Construction',
//   'Less than 1 Year',
//   '1–5 Years',
//   '5–10 Years',
//   '10–15 Years',
//   '15–20 Years',
//   'Above 20 Years',
// ];

// const PREFERRED_TENANT_OPTIONS = [
//   'Family Only',
//   'Bachelor (Male)',
//   'Bachelor (Female)',
//   'Working Professionals',
//   'Anyone / No Preference',
//   'Company Lease / Corporate Guest House',
// ];

// const PET_ACCOMMODATION_OPTIONS = [
//   'Dogs & Cats Allowed',
//   'Allowed',
//   'Not Allowed',
//   'Owner Approval Required',
// ];

// const WATER_SUPPLY_OPTIONS = [
//   'Municipal Water',
//   'Borewell Water',
//   '24×7 Water Supply',
//   'Both Municipal & Borewell',
// ];

// const FURNISHING_ITEMS = [
//   'Modular Kitchen',
//   'Wardrobes',
//   'Air Conditioners (AC)',
//   'Beds',
//   'Sofa Set',
//   'Dining Table',
//   'Refrigerator',
//   'Washing Machine',
//   'Water Purifier (RO)',
//   'Geysers',
// ];

// const OVERLOOKING_OPTIONS = [
//   'Main Road',
//   'Park / Garden',
//   'Swimming Pool',
//   'Clubhouse',
//   'City Skyline',
//   'Internal Courtyard',
// ];

// const SECURITY_OPTIONS = [
//   'Gated Community',
//   '24/7 Security Guard',
//   'CCTV Surveillance',
//   'Video Door Phone',
//   'Biometric / Smart Lock',
//   'Intercom Facility',
// ];

// const LIFESTYLE_OPTIONS = [
//   'Lift / Elevator',
//   'Clubhouse',
//   'Swimming Pool',
//   'Gymnasium',
//   'Children’s Play Area',
//   'Rainwater Harvesting',
//   'Waste Disposal',
//   'Jogging Track',
//   'Visitor Parking',
// ];

// const PHOTO_CATEGORIES = [
//   { key: 'livingRoom', label: 'Living Room', sample: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80' },
//   { key: 'masterBedroom', label: 'Master Bedroom', sample: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80' },
//   { key: 'kitchen', label: 'Kitchen', sample: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' },
//   { key: 'bathrooms', label: 'Bathrooms', sample: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
//   { key: 'balconyView', label: 'Balcony View', sample: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
//   { key: 'exterior', label: 'Building Exterior', sample: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
//   { key: 'floorPlan', label: 'Floor Plan', sample: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80' },
// ];

// const INITIAL_DATA = {
//   // Step 1: Basic Information
//   listingType: 'For Sale',
//   propertyCategory: 'Residential',
//   propertySubType: 'Flat / Apartment',
//   projectName: '',
//   propertyAddress: '',
//   nearLandmark: '',
//   city: 'Pune',
//   locality: '',
//   pinCode: '',
//   floorNumber: '7',
//   totalFloors: '14',
//   wingName: 'Tower B',

//   // Step 2: Property Configuration & Specifications
//   configuration: '3 BHK',
//   customConfig: '',
//   areaUnit: 'sq. ft.',
//   carpetArea: '1250',
//   builtUpArea: '1480',
//   superBuiltUpArea: '1776', // 1480 + 20%
//   bedrooms: 3,
//   bathrooms: 3,
//   balconies: 2,
//   servantRoom: false,
//   studyRoom: true,
//   poojaRoom: true,
//   storeRoom: false,
//   furnishingStatus: 'Semi-Furnished',
//   selectedFurnishingDropdown: 'Modular Kitchen',
//   furnishingItems: ['Modular Kitchen', 'Wardrobes', 'Air Conditioners (AC)', 'Water Purifier (RO)', 'Geysers'],
//   propertyAge: '1–5 Years',
//   availableFrom: '2026-12-15',
//   entranceFacing: 'East',
//   preferredTenants: ['Family Only', 'Working Professionals'],
//   overlooking: ['Park / Garden', 'Swimming Pool'],
//   coveredCarParking: 2,
//   coveredBikeParking: 1,
//   openParking: 0,
//   evCharging: true,

//   // Step 3: Pricing & Loan Builder
//   expectedPrice: '14500000',
//   priceNegotiable: true,
//   maintenanceAmount: '4500',
//   maintenanceFrequency: 'Monthly',
//   clubMembershipIncluded: true,
//   parkingChargesIncluded: true,
//   loanAmount: '10000000',
//   loanInterestRate: '8.5',
//   loanTenureYears: '20',

//   // Rent / Lease / PG
//   monthlyRent: '42000',
//   rentMaintenanceType: 'Extra',
//   rentMaintenanceAmount: '4500',
//   securityDepositAmount: '126000',
//   securityDepositMonths: 3,
//   lockInMonths: '6',
//   noticePeriodMonths: '2',

//   // Step 4: Amenities & Insights
//   powerBackup: '100% Full',
//   waterSupply: 'Both Municipal & Borewell',
//   pipedGas: true,
//   securityFeatures: ['Gated Community', '24/7 Security Guard', 'CCTV Surveillance', 'Video Door Phone'],
//   lifestyleFeatures: ['Lift / Elevator', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Children’s Play Area', 'Rainwater Harvesting'],
//   crossVentilation: 'High',
//   ambientNoise: 'Quiet Residential',
//   petPolicy: ['Dogs & Cats Allowed'],
//   walkMetroMins: '4',
//   walkGroceryMins: '3',
//   walkParkMins: '2',
//   walkHospitalMins: '10',
//   walkSchoolMins: '5',
//   walkBankMins: '4',
//   ownerPersonalNote: 'Waking up to birdsong overlooking the central podium garden while being 4 minutes from the Metro station makes this home extraordinarily peaceful yet super connected.',

//   // Step 5: Media & Publish
//   photos: {},
//   videoTourUrl: '',
// };

// // --- HELPER FUNCTIONS ---
// const formatCurrency = (val) => {
//   const num = Number(val);
//   if (!num || isNaN(num)) return '₹0';
//   if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
//   if (num >= 100000) return `₹${(num / 100000).toFixed(2)} Lac`;
//   return `₹${num.toLocaleString('en-IN')}`;
// };

// export default function App() {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(INITIAL_DATA);
//   const [showPreview, setShowPreview] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSaved, setLastSaved] = useState('Just now');
//   const [stepErrors, setStepErrors] = useState({});

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       const now = new Date();
//       setLastSaved(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
//     }, 800);
//     return () => clearTimeout(timer);
//   }, [formData]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   // Auto-calculate Super Built-up Area as Built-up Area + 20%
//   const handleBuiltUpAreaChange = (val) => {
//     const numeric = Number(val);
//     const calculatedSuper = val && !isNaN(numeric) && numeric > 0
//       ? String(Math.round(numeric * 1.2))
//       : '';
//     setFormData((prev) => ({
//       ...prev,
//       builtUpArea: val,
//       superBuiltUpArea: calculatedSuper,
//     }));
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = Array.isArray(prev[field]) ? prev[field] : [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   // Calculate Property Readiness Score (0 - 100)
//   const wfhScore = useMemo(() => {
//     let score = 45;
//     if (formData.studyRoom) score += 15;
//     if (formData.powerBackup === '100% Full') score += 20;
//     else if (formData.powerBackup === 'Partial') score += 10;
//     if (formData.ambientNoise === 'Quiet Residential') score += 10;
//     if (formData.crossVentilation === 'High') score += 10;
//     return Math.min(100, score);
//   }, [
//     formData.studyRoom,
//     formData.powerBackup,
//     formData.ambientNoise,
//     formData.crossVentilation,
//   ]);

//   // Calculate Price per sq. ft.
//   const pricePerSqFt = useMemo(() => {
//     const price = Number(formData.expectedPrice);
//     const area = Number(formData.carpetArea) || Number(formData.builtUpArea);
//     if (!price || !area) return 0;
//     const areaInSqFt = formData.areaUnit === 'sq. m.' ? area * 10.7639 : area;
//     return Math.round(price / areaInSqFt);
//   }, [formData.expectedPrice, formData.carpetArea, formData.builtUpArea, formData.areaUnit]);

//   // Loan Builder EMI Calculation
//   const loanSummary = useMemo(() => {
//     const principal = Math.max(0, Number(formData.loanAmount) || 0);
//     const annualRate = Math.max(0, Number(formData.loanInterestRate) || 0);
//     const years = Math.max(1, Number(formData.loanTenureYears) || 1);
//     const months = years * 12;
//     const monthlyRate = annualRate / 12 / 100;

//     if (!principal) {
//       return { emi: 0, totalInterest: 0, totalPayable: 0 };
//     }
//     if (monthlyRate === 0) {
//       const emi = Math.round(principal / months);
//       return { emi, totalInterest: 0, totalPayable: principal };
//     }

//     const factor = Math.pow(1 + monthlyRate, months);
//     const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
//     const totalPayable = emi * months;
//     const totalInterest = Math.max(0, totalPayable - principal);
//     return { emi, totalInterest, totalPayable };
//   }, [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]);

//   // Overall completion percentage across 5 steps
//   const completionPercent = useMemo(() => {
//     let filled = 0;
//     const checks = [
//       formData.projectName,
//       formData.locality,
//       formData.carpetArea,
//       formData.listingType === 'For Sale' ? formData.expectedPrice : formData.monthlyRent,
//       formData.preferredTenants.length > 0,
//       formData.ownerPersonalNote,
//       Object.keys(formData.photos).length > 0,
//     ];
//     checks.forEach((c) => {
//       if (c) filled++;
//     });
//     return Math.round((filled / checks.length) * 100);
//   }, [formData]);

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: {
//             url: ev.target.result,
//             name: file.name,
//           },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = {
//         url: cat.sample,
//         name: `${cat.key}_sample.jpg`,
//       };
//     });
//     updateField('photos', sampleMap);
//   };

//   const isVillaOrBungalow = ['Villa', 'Independent House'].includes(formData.propertySubType);

//   // Step Validation for 5 Steps
//   const validateStep = (step) => {
//     const errors = {};
//     if (step === 1) {
//       if (!formData.projectName.trim()) errors.projectName = 'Project or building name is required';
//       if (!formData.locality.trim()) errors.locality = 'Locality or sector is required';
//       if (isVillaOrBungalow && !formData.propertyAddress.trim()) {
//         errors.propertyAddress = 'Property address is required for Villa / Bungalow';
//       }
//     }
//     if (step === 2) {
//       if (!formData.carpetArea || Number(formData.carpetArea) <= 0) {
//         errors.carpetArea = 'Please enter valid carpet area';
//       }
//     }
//     if (step === 3) {
//       if (formData.listingType === 'For Sale' && (!formData.expectedPrice || Number(formData.expectedPrice) <= 0)) {
//         errors.expectedPrice = 'Expected sale price is required';
//       }
//       if (formData.listingType !== 'For Sale' && (!formData.monthlyRent || Number(formData.monthlyRent) <= 0)) {
//         errors.monthlyRent = 'Monthly rent is required';
//       }
//     }
//     setStepErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleNext = () => {
//     if (validateStep(currentStep)) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const downloadJsonSchema = () => {
//     const payload = {
//       ...formData,
//       computedMetrics: {
//         readinessScore: wfhScore,
//         pricePerSqFt: formData.listingType === 'For Sale' ? pricePerSqFt : null,
//         estimatedMonthlyEmi: loanSummary.emi,
//         submittedAt: new Date().toISOString(),
//       },
//     };
//     const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `zero-briks-listing-${formData.projectName.toLowerCase().replace(/\s+/g, '-') || 'draft'}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // --- SUBMITTED CONFIRMATION VIEW ---
//   if (isSubmitted) {
//     return (
//       <div className="min-h-screen bg-[#FAF7F2] text-[#3A3D3E] py-10 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-3xl mx-auto bg-[#FFFDF9] rounded-3xl shadow-xl border border-[#E8DFD1] overflow-hidden">
//           <div className="bg-gradient-to-r from-[#4E100C] via-[#731A15] to-[#9B7B34] p-8 text-white text-center">
//             <div className="w-16 h-16 bg-white/15 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#E5C16C]/40">
//               <CheckCircle2 className="w-10 h-10 text-[#F6DC96]" />
//             </div>
//             <h1 className="text-2xl sm:text-3xl font-bold">ZEROBRIKS Listing Published!</h1>
//             <p className="text-[#F7E8C8] mt-2 text-sm sm:text-base">
//               Your property at <span className="font-semibold text-white">{formData.projectName || 'Your Residence'}</span> is now live.
//             </p>
//           </div>

//           <div className="p-6 sm:p-8 space-y-6">
//             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//               <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
//                 <span className="text-xs text-[#4A4D4E] block">Listing Type</span>
//                 <span className="font-bold text-[#731A15]">{formData.listingType}</span>
//               </div>
//               <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
//                 <span className="text-xs text-[#4A4D4E] block">Configuration</span>
//                 <span className="font-bold text-[#3A3D3E]">
//                   {formData.configuration === 'Custom' ? formData.customConfig : formData.configuration}
//                 </span>
//               </div>
//               <div className="bg-[#FBF6EC] p-4 rounded-2xl border border-[#DFC99B]">
//                 <span className="text-xs text-[#9B7B34] block">Readiness Score</span>
//                 <span className="font-bold text-[#731A15]">{wfhScore}/100</span>
//               </div>
//             </div>

//             <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8DFD1] space-y-2 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Headline Quote:</span>
//                 <span className="font-semibold text-[#731A15]">
//                   {formData.listingType === 'For Sale'
//                     ? `${formatCurrency(formData.expectedPrice)} (${formatCurrency(pricePerSqFt)}/sq.ft)`
//                     : `${formatCurrency(formData.monthlyRent)} / month`}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Property Address:</span>
//                 <span className="font-medium text-[#3A3D3E]">
//                   {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
//                   {formData.locality}, {formData.city}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Est. Loan EMI:</span>
//                 <span className="font-semibold text-[#9B7B34]">{formatCurrency(loanSummary.emi)} / month</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Photos Uploaded:</span>
//                 <span className="font-medium text-[#3A3D3E]">{Object.keys(formData.photos).length} / 7 categories</span>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-3 justify-center pt-2">
//               <button
//                 onClick={() => setShowPreview(true)}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#57120E] transition shadow-sm"
//               >
//                 <Eye className="w-4 h-4" /> View Live Buyer Card
//               </button>
//               <button
//                 onClick={downloadJsonSchema}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4A4D4E] text-white font-semibold hover:bg-[#323435] transition shadow-sm"
//               >
//                 <Download className="w-4 h-4" /> Export Listing JSON
//               </button>
//               <button
//                 onClick={() => {
//                   setIsSubmitted(false);
//                   setCurrentStep(1);
//                 }}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#9B7B34] text-[#731A15] font-semibold hover:bg-[#FBF8F3] transition"
//               >
//                 <RotateCcw className="w-4 h-4" /> Edit Listing
//               </button>
//             </div>
//           </div>
//         </div>

//         {showPreview && (
//           <LivePreviewModal
//             formData={formData}
//             wfhScore={wfhScore}
//             pricePerSqFt={pricePerSqFt}
//             loanSummary={loanSummary}
//             onClose={() => setShowPreview(false)}
//           />
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#FAF7F2] text-[#3A3D3E] font-sans pb-16">
//       {/* TOP HEADER BAR */}
//       <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur border-b border-[#E8DFD1]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#731A15] to-[#9B7B34] flex items-center justify-center text-white shadow-sm">
//               <Building2 className="w-5 h-5" />
//             </div>
//             <div>
//               <span className="font-bold text-[#731A15] text-base sm:text-lg tracking-tight block leading-none">
//                 ZERO <span className="text-[#9B7B34]">BRIKS</span>
//               </span>
//               <span className="text-xs text-[#4A4D4E] hidden sm:inline">
//                 Your Digital Agent.
//               </span>
//             </div>
//           </div>

//           <div className="flex items-center gap-3 sm:gap-4">
//             <div className="hidden md:flex items-center gap-1.5 text-xs text-[#4A4D4E] bg-[#FBF8F3] border border-[#E8DFD1] px-3 py-1.5 rounded-full">
//               <Check className="w-3.5 h-3.5 text-[#9B7B34]" />
//               <span>Draft saved {lastSaved}</span>
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowPreview(true)}
//               className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#FBF8F3] text-[#731A15] hover:bg-[#F5EBD6] border border-[#DFC99B] font-semibold text-xs sm:text-sm transition"
//             >
//               <Eye className="w-4 h-4" />
//               <span>Live Listing Preview</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* MAIN CONTAINER (UPPER STEP NAVIGATION BAR + SUMMARY STRIP) */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6">
//         {/* UPPER STEPPER & PROGRESS BAR */}
//         <section className="bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-4 sm:p-5 space-y-4">
//           <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8DFD1]">
//             <div className="flex items-center gap-3">
//               <span className="text-xs font-bold uppercase tracking-wider text-[#4A4D4E]">Listing Progress</span>
//               <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FBF8F3] text-[#731A15] border border-[#DFC99B]">
//                 {completionPercent}% Complete
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-xs">
//               <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#2D0C0A] via-[#731A15] to-[#9B7B34] text-white font-bold flex items-center gap-1.5 shadow-xs">
//                 <Wifi className="w-3.5 h-3.5 text-[#F6DC96]" />
//                 <span>Property Score: {wfhScore}/100</span>
//               </span>
//             </div>
//           </div>

//           <div className="w-full h-1.5 bg-[#FAF7F2] rounded-full overflow-hidden">
//             <div
//               className="h-full bg-gradient-to-r from-[#731A15] to-[#9B7B34] transition-all duration-500"
//               style={{ width: `${completionPercent}%` }}
//             />
//           </div>

//           <nav aria-label="Listing steps" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-1">
//             {STEPS.map((step) => {
//               const Icon = step.icon;
//               const isActive = currentStep === step.id;
//               const isDone = currentStep > step.id;
//               return (
//                 <button
//                   key={step.id}
//                   type="button"
//                   onClick={() => setCurrentStep(step.id)}
//                   className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl border text-left transition ${
//                     isActive
//                       ? 'bg-[#731A15] text-white border-[#731A15] shadow-sm'
//                       : isDone
//                       ? 'bg-[#FBF8F3] text-[#3A3D3E] border-[#DFC99B] hover:border-[#9B7B34]'
//                       : 'bg-[#FAF7F2] text-[#4A4D4E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                   }`}
//                 >
//                   <div
//                     className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
//                       isActive
//                         ? 'bg-white/20 text-white'
//                         : isDone
//                         ? 'bg-white text-[#9B7B34] border border-[#DFC99B]'
//                         : 'bg-white text-[#4A4D4E] border border-[#E8DFD1]'
//                     }`}
//                   >
//                     {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <div className="text-xs font-bold leading-snug line-clamp-2">
//                       {step.id}. {step.title}
//                     </div>
//                   </div>
//                 </button>
//               );
//             })}
//           </nav>
//         </section>

//         {/* MAIN FORM PANEL */}
//         <div className="space-y-6">
//           <div className="bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-6 sm:p-8">
//             {/* STEP HEADER */}
//             <div className="border-b border-[#E8DFD1] pb-5 mb-6 flex flex-wrap items-center justify-between gap-4">
//               <div className="max-w-3xl">
//                 <span className="text-xs font-bold uppercase tracking-wider text-[#9B7B34]">
//                   Step {currentStep} of 5
//                 </span>
//                 <h2 className="text-xl sm:text-2xl font-bold text-[#731A15] mt-0.5">
//                   {STEPS[currentStep - 1].title}
//                 </h2>
//                 <p className="text-sm text-[#4A4D4E] mt-1">{STEPS[currentStep - 1].subtitle}</p>
//               </div>
//               <div className="text-right hidden sm:block">
//                 <span className="text-xs text-[#6B6E70] block">Listing Mode</span>
//                 <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FBF8F3] text-[#731A15] border border-[#DFC99B]">
//                   {formData.listingType} • {formData.propertySubType}
//                 </span>
//               </div>
//             </div>

//             {/* =====================================================================
//                 STEP 1: BASIC INFORMATION
//             ====================================================================== */}
//             {currentStep === 1 && (
//               <div className="space-y-7">
//                 {/* Listing Type Radio Pills */}
//                 <div>
//                   <label className="block text-sm font-semibold text-[#3A3D3E] mb-2.5">
//                     Listing Type *
//                   </label>
//                   <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                     {['For Sale', 'For Rent / Lease', 'PG or Co-living'].map((type) => (
//                       <button
//                         key={type}
//                         type="button"
//                         onClick={() => updateField('listingType', type)}
//                         className={`py-3 px-4 rounded-xl border text-sm font-semibold transition flex items-center justify-center gap-2 ${
//                           formData.listingType === type
//                             ? 'bg-[#731A15] text-white border-[#731A15] shadow-sm'
//                             : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                         }`}
//                       >
//                         {formData.listingType === type && <Check className="w-4 h-4" />}
//                         <span>{type}</span>
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Property Category & Dynamic Sub-Type */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                       Property Category *
//                     </label>
//                     <select
//                       value={formData.propertyCategory}
//                       onChange={(e) => {
//                         const newCat = e.target.value;
//                         updateField('propertyCategory', newCat);
//                         updateField('propertySubType', SUB_TYPES_BY_CATEGORY[newCat][0]);
//                       }}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                     >
//                       {Object.keys(SUB_TYPES_BY_CATEGORY).map((cat) => (
//                         <option key={cat} value={cat}>
//                           {cat}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                       Property Sub-Type *
//                     </label>
//                     <select
//                       value={formData.propertySubType}
//                       onChange={(e) => updateField('propertySubType', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                     >
//                       {(SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || []).map((sub) => (
//                         <option key={sub} value={sub}>
//                           {sub}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 {/* Project & Locality */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E8DFD1]">
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                       Project / Society / Building Name *
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="e.g. Blue Ridge Township"
//                       value={formData.projectName}
//                       onChange={(e) => updateField('projectName', e.target.value)}
//                       className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                         stepErrors.projectName ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                       }`}
//                     />
//                     {stepErrors.projectName && (
//                       <p className="text-xs text-rose-600 mt-1">{stepErrors.projectName}</p>
//                     )}
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                       Locality / Sector *
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="e.g. Baner / Hinjawadi"
//                       value={formData.locality}
//                       onChange={(e) => updateField('locality', e.target.value)}
//                       className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                         stepErrors.locality ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                       }`}
//                     />
//                     {stepErrors.locality && (
//                       <p className="text-xs text-rose-600 mt-1">{stepErrors.locality}</p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Property Address (Mandatory for Villa / Bungalow) */}
//                 <div>
//                   <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                     Property Address {isVillaOrBungalow && <span className="text-rose-600">*</span>}
//                   </label>
//                   <input
//                     type="text"
//                     placeholder={
//                       isVillaOrBungalow
//                         ? 'Villa / Bungalow No, Street Name, Area'
//                         : 'Flat / Plot No, Street Name, Area'
//                     }
//                     value={formData.propertyAddress}
//                     onChange={(e) => updateField('propertyAddress', e.target.value)}
//                     className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                       stepErrors.propertyAddress ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                     }`}
//                   />
//                   {stepErrors.propertyAddress && (
//                     <p className="text-xs text-rose-600 mt-1">{stepErrors.propertyAddress}</p>
//                   )}
//                 </div>

//                 {/* City, Near Landmark, PIN Code */}
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">City</label>
//                     <input
//                       type="text"
//                       value={formData.city}
//                       onChange={(e) => updateField('city', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">Near Landmark</label>
//                     <input
//                       type="text"
//                       placeholder="e.g. Near Metro Station"
//                       value={formData.nearLandmark}
//                       onChange={(e) => updateField('nearLandmark', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">PIN Code</label>
//                     <input
//                       type="text"
//                       maxLength={6}
//                       placeholder="411045"
//                       value={formData.pinCode}
//                       onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                     />
//                   </div>
//                 </div>

//                 {/* Floor & Tower Details */}
//                 <div className="pt-3 border-t border-[#E8DFD1]">
//                   <h3 className="text-sm font-bold text-[#731A15] mb-3">Floor & Building Details</h3>
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">Property Floor</label>
//                       <input
//                         type="text"
//                         placeholder="e.g. 7 (or Ground)"
//                         value={formData.floorNumber}
//                         onChange={(e) => updateField('floorNumber', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                         Total Floors in Building
//                       </label>
//                       <input
//                         type="number"
//                         placeholder="e.g. 14"
//                         value={formData.totalFloors}
//                         onChange={(e) => updateField('totalFloors', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                         Wing / Tower Name
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Tower B / Wing A"
//                         value={formData.wingName}
//                         onChange={(e) => updateField('wingName', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* =====================================================================
//                 STEP 2: PROPERTY CONFIGURATION & SPECIFICATIONS
//             ====================================================================== */}
//             {currentStep === 2 && (
//               <div className="space-y-7">
//                 {/* Configuration */}
//                 <div>
//                   <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">Property Configuration</label>
//                   <div className="flex flex-wrap gap-2.5">
//                     {['1 RK', '1 BHK', '2 BHK', '3 BHK', '4+ BHK', 'Custom'].map((cfg) => (
//                       <button
//                         key={cfg}
//                         type="button"
//                         onClick={() => updateField('configuration', cfg)}
//                         className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
//                           formData.configuration === cfg
//                             ? 'bg-[#731A15] text-white border-[#731A15]'
//                             : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                         }`}
//                       >
//                         {cfg}
//                       </button>
//                     ))}
//                   </div>
//                   {formData.configuration === 'Custom' && (
//                     <div className="mt-3 space-y-1.5">
//                       <input
//                         type="text"
//                         inputMode="decimal"
//                         placeholder="e.g. 2.5 BHK, 1.5, or 4.5 BHK Duplex"
//                         value={formData.customConfig}
//                         onChange={(e) => {
//                           const sanitized = e.target.value.replace(/[^0-9a-zA-Z.\s/-]/g, '');
//                           updateField('customConfig', sanitized);
//                         }}
//                         className="w-full sm:w-80 rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                       />
//                       <p className="text-xs text-[#6B6E70]">
//                         Decimal configurations supported (e.g., <span className="font-semibold">2.5 BHK</span> or <span className="font-semibold">1.5</span>).
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 {/* Area Metrics (Super Built-up Area auto-calculated as Built-up Area + 20%) */}
//                 <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-4">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-bold text-[#731A15]">Property Area Details *</span>
//                     <div className="inline-flex rounded-lg bg-[#EFE0C4] p-0.5 text-xs font-semibold">
//                       {['sq. ft.', 'sq. m.'].map((unit) => (
//                         <button
//                           key={unit}
//                           type="button"
//                           onClick={() => updateField('areaUnit', unit)}
//                           className={`px-3 py-1 rounded-md transition ${
//                             formData.areaUnit === unit ? 'bg-[#731A15] text-white shadow-sm' : 'text-[#3A3D3E]'
//                           }`}
//                         >
//                           {unit}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                         Carpet Area ({formData.areaUnit}) *
//                       </label>
//                       <input
//                         type="number"
//                         value={formData.carpetArea}
//                         onChange={(e) => updateField('carpetArea', e.target.value)}
//                         className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm ${
//                           stepErrors.carpetArea ? 'border-rose-400' : 'border-[#DDD2C0]'
//                         }`}
//                       />
//                       {stepErrors.carpetArea && (
//                         <p className="text-xs text-rose-600 mt-1">{stepErrors.carpetArea}</p>
//                       )}
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                         Built-up Area ({formData.areaUnit})
//                       </label>
//                       <input
//                         type="number"
//                         value={formData.builtUpArea}
//                         onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                         Super Built-up ({formData.areaUnit}) <span className="text-[#9B7B34]">(+20% Auto)</span>
//                       </label>
//                       <input
//                         type="number"
//                         value={formData.superBuiltUpArea}
//                         onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Room Breakdown */}
//                 <div className="space-y-4">
//                   <label className="block text-sm font-bold text-[#731A15]">Room & Layout Details</label>
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     {[
//                       { key: 'bedrooms', label: 'Bedrooms' },
//                       { key: 'bathrooms', label: 'Bathrooms' },
//                       { key: 'balconies', label: 'Balconies' },
//                     ].map((room) => (
//                       <div
//                         key={room.key}
//                         className="flex items-center justify-between p-3.5 rounded-xl border border-[#E8DFD1] bg-white"
//                       >
//                         <span className="text-sm font-semibold text-[#3A3D3E]">{room.label}</span>
//                         <div className="flex items-center gap-3">
//                           <button
//                             type="button"
//                             onClick={() => updateField(room.key, Math.max(0, formData[room.key] - 1))}
//                             className="w-8 h-8 rounded-lg bg-[#FAF7F2] hover:bg-[#EFE0C4] flex items-center justify-center text-[#3A3D3E]"
//                           >
//                             <Minus className="w-4 h-4" />
//                           </button>
//                           <span className="w-5 text-center font-bold text-sm">{formData[room.key]}</span>
//                           <button
//                             type="button"
//                             onClick={() => updateField(room.key, formData[room.key] + 1)}
//                             className="w-8 h-8 rounded-lg bg-[#FBF8F3] hover:bg-[#EFE0C4] text-[#731A15] flex items-center justify-center"
//                           >
//                             <Plus className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Additional Rooms (Non-selectable static tags) */}
//                   <div className="space-y-2 pt-1">
//                     <span className="block text-xs font-semibold text-[#4A4D4E]">Additional Rooms (Optional)</span>
//                     <div className="flex flex-wrap gap-3">
//                       {[
//                         { key: 'servantRoom', label: 'Servant Room' },
//                         { key: 'studyRoom', label: 'Study / Home Office Room' },
//                         { key: 'poojaRoom', label: 'Pooja Room' },
//                         { key: 'storeRoom', label: 'Store Room' },
//                       ].map((extra) => (
//                         <span
//                           key={extra.key}
//                           aria-disabled="true"
//                           className="px-4 py-2 rounded-xl text-xs font-semibold border bg-[#FAF7F2] border-[#E8DFD1] text-[#3A3D3E] select-none cursor-default inline-flex items-center"
//                         >
//                           {extra.label}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Furnishing Status + Dropdown */}
//                 <div className="space-y-3">
//                   <label className="block text-sm font-bold text-[#731A15]">Furnishing Status</label>
//                   <div className="grid grid-cols-3 gap-3">
//                     {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((status) => (
//                       <button
//                         key={status}
//                         type="button"
//                         onClick={() => updateField('furnishingStatus', status)}
//                         className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
//                           formData.furnishingStatus === status
//                             ? 'bg-[#731A15] text-white border-[#731A15]'
//                             : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                         }`}
//                       >
//                         {status}
//                       </button>
//                     ))}
//                   </div>

//                   {formData.furnishingStatus !== 'Unfurnished' && (
//                     <div className="bg-[#FBF8F3] border border-[#DFC99B] rounded-2xl p-4 mt-3 space-y-3">
//                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//                         <label
//                           htmlFor="furnishing-dropdown"
//                           className="text-xs font-bold uppercase tracking-wider text-[#731A15]"
//                         >
//                           Included Furnishings & Appliances
//                         </label>
//                         <select
//                           id="furnishing-dropdown"
//                           value={formData.selectedFurnishingDropdown}
//                           onChange={(e) => handleAddFurnishingFromDropdown(e.target.value)}
//                           className="w-full sm:w-72 rounded-xl border border-[#9B7B34] bg-white px-3.5 py-2.5 text-sm font-medium text-[#3A3D3E] focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                         >
//                           <option value="" disabled>
//                             Select item to include...
//                           </option>
//                           {FURNISHING_ITEMS.map((item) => (
//                             <option key={item} value={item}>
//                               {item} {formData.furnishingItems.includes(item) ? '(Included)' : ''}
//                             </option>
//                           ))}
//                         </select>
//                       </div>

//                       <div className="flex flex-wrap gap-2 pt-1">
//                         {formData.furnishingItems.map((item) => (
//                           <span
//                             key={item}
//                             className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DFC99B] text-xs font-semibold text-[#731A15]"
//                           >
//                             <span>{item}</span>
//                             <button
//                               type="button"
//                               onClick={() => toggleArrayItem('furnishingItems', item)}
//                               className="text-[#9B7B34] hover:text-[#731A15]"
//                               title={`Remove ${item}`}
//                             >
//                               <X className="w-3 h-3" />
//                             </button>
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 {/* Age of Property, Main Entrance Facing & Available From */}
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E8DFD1]">
//                   <div>
//                     <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">Age of Property</label>
//                     <select
//                       value={formData.propertyAge}
//                       onChange={(e) => updateField('propertyAge', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                     >
//                       {AGE_OF_PROPERTY_OPTIONS.map((age) => (
//                         <option key={age} value={age}>
//                           {age}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5 flex items-center gap-1">
//                       <Compass className="w-3.5 h-3.5 text-[#9B7B34]" /> Main Entrance Facing
//                     </label>
//                     <select
//                       value={formData.entranceFacing}
//                       onChange={(e) => updateField('entranceFacing', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                     >
//                       {['North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West'].map(
//                         (dir) => (
//                           <option key={dir} value={dir}>
//                             {dir}
//                           </option>
//                         )
//                       )}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">Available From</label>
//                     <input
//                       type="date"
//                       value={formData.availableFrom}
//                       onChange={(e) => updateField('availableFrom', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                     />
//                   </div>
//                 </div>

//                 {/* Preferred Tenant Profile (Multi-Selection) */}
//                 <div className="pt-2 border-t border-[#E8DFD1]">
//                   <label className="block text-xs font-semibold text-[#4A4D4E] mb-2">
//                     Preferred Tenant Profile (Multi-Selection)
//                   </label>
//                   <div className="flex flex-wrap gap-2">
//                     {PREFERRED_TENANT_OPTIONS.map((tenant) => {
//                       const selected = formData.preferredTenants.includes(tenant);
//                       return (
//                         <button
//                           key={tenant}
//                           type="button"
//                           onClick={() => toggleArrayItem('preferredTenants', tenant)}
//                           className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition ${
//                             selected
//                               ? 'bg-[#731A15] text-white border-[#731A15]'
//                               : 'bg-white text-[#4A4D4E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                           }`}
//                         >
//                           {selected && <Check className="w-3.5 h-3.5" />}
//                           <span>{tenant}</span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Overlooking / Balcony View */}
//                 <div>
//                   <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                     Overlooking / Balcony View
//                   </label>
//                   <div className="flex flex-wrap gap-1.5">
//                     {OVERLOOKING_OPTIONS.map((view) => {
//                       const selected = formData.overlooking.includes(view);
//                       return (
//                         <button
//                           key={view}
//                           type="button"
//                           onClick={() => toggleArrayItem('overlooking', view)}
//                           className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
//                             selected
//                               ? 'bg-[#731A15] text-white border-[#731A15]'
//                               : 'bg-white text-[#4A4D4E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                           }`}
//                         >
//                           {view}
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Parking & EV */}
//                 <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] space-y-3">
//                   <span className="text-sm font-bold text-[#731A15] flex items-center gap-2">
//                     <Car className="w-4 h-4 text-[#9B7B34]" /> Parking & EV Infrastructure
//                   </span>
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                     <div>
//                       <label className="block text-xs text-[#4A4D4E] mb-1">Covered Car Slots</label>
//                       <input
//                         type="number"
//                         min="0"
//                         value={formData.coveredCarParking}
//                         onChange={(e) => updateField('coveredCarParking', Number(e.target.value))}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs text-[#4A4D4E] mb-1">Covered Bike Slots</label>
//                       <input
//                         type="number"
//                         min="0"
//                         value={formData.coveredBikeParking}
//                         onChange={(e) => updateField('coveredBikeParking', Number(e.target.value))}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs text-[#4A4D4E] mb-1">Open Parking Slots</label>
//                       <input
//                         type="number"
//                         min="0"
//                         value={formData.openParking}
//                         onChange={(e) => updateField('openParking', Number(e.target.value))}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                       />
//                     </div>
//                   </div>

//                   <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
//                     <input
//                       type="checkbox"
//                       checked={formData.evCharging}
//                       onChange={(e) => updateField('evCharging', e.target.checked)}
//                       className="w-4 h-4 rounded text-[#731A15]"
//                     />
//                     <span className="text-sm font-medium text-[#3A3D3E]">
//                       Dedicated EV Charging Point Available in Parking Slot
//                     </span>
//                   </label>
//                 </div>
//               </div>
//             )}

//             {/* =====================================================================
//                 STEP 3: PRICING & LOAN BUILDER
//             ====================================================================== */}
//             {currentStep === 3 && (
//               <div className="space-y-7">
//                 {formData.listingType === 'For Sale' ? (
//                   <>
//                     <div className="bg-[#FBF8F3] border border-[#DFC99B] rounded-2xl p-5 space-y-4">
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
//                         <div>
//                           <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                             Expected Sale Price (₹) *
//                           </label>
//                           <input
//                             type="number"
//                             value={formData.expectedPrice}
//                             onChange={(e) => {
//                               const val = e.target.value;
//                               updateField('expectedPrice', val);
//                               updateField('loanAmount', String(Math.round(Number(val || 0) * 0.7)));
//                             }}
//                             className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
//                               stepErrors.expectedPrice ? 'border-rose-400' : 'border-[#DDD2C0]'
//                             }`}
//                           />
//                           <span className="text-xs font-semibold text-[#731A15] mt-1 block">
//                             Formatted: {formatCurrency(formData.expectedPrice)}
//                           </span>
//                           {stepErrors.expectedPrice && (
//                             <p className="text-xs text-rose-600 mt-1">{stepErrors.expectedPrice}</p>
//                           )}
//                         </div>

//                         <div className="bg-white p-4 rounded-xl border border-[#E8DFD1] flex items-center justify-between">
//                           <div>
//                             <span className="text-xs text-[#6B6E70] block">Auto-Calculated Rate</span>
//                             <span className="text-lg font-extrabold text-[#731A15]">
//                               ₹{pricePerSqFt.toLocaleString('en-IN')}{' '}
//                               <span className="text-xs font-normal text-[#4A4D4E]">/ sq. ft.</span>
//                             </span>
//                           </div>
//                           <label className="flex items-center gap-2 cursor-pointer">
//                             <input
//                               type="checkbox"
//                               checked={formData.priceNegotiable}
//                               onChange={(e) => updateField('priceNegotiable', e.target.checked)}
//                               className="w-4 h-4 rounded text-[#731A15]"
//                             />
//                             <span className="text-xs font-semibold text-[#3A3D3E]">Negotiable</span>
//                           </label>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                           Society Maintenance Charges (₹)
//                         </label>
//                         <div className="flex gap-2">
//                           <input
//                             type="number"
//                             value={formData.maintenanceAmount}
//                             onChange={(e) => updateField('maintenanceAmount', e.target.value)}
//                             className="flex-1 rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                           />
//                           <select
//                             value={formData.maintenanceFrequency}
//                             onChange={(e) => updateField('maintenanceFrequency', e.target.value)}
//                             className="rounded-xl border border-[#DDD2C0] bg-white px-3 py-2.5 text-sm"
//                           >
//                             <option value="Monthly">Monthly</option>
//                             <option value="Annual">Annual</option>
//                           </select>
//                         </div>
//                       </div>

//                       <div className="flex flex-col justify-center gap-2.5 pt-2">
//                         <label className="flex items-center gap-2 text-sm text-[#3A3D3E] cursor-pointer">
//                           <input
//                             type="checkbox"
//                             checked={formData.clubMembershipIncluded}
//                             onChange={(e) => updateField('clubMembershipIncluded', e.target.checked)}
//                             className="rounded text-[#731A15]"
//                           />
//                           <span>Club Membership Included in Price</span>
//                         </label>
//                         <label className="flex items-center gap-2 text-sm text-[#3A3D3E] cursor-pointer">
//                           <input
//                             type="checkbox"
//                             checked={formData.parkingChargesIncluded}
//                             onChange={(e) => updateField('parkingChargesIncluded', e.target.checked)}
//                             className="rounded text-[#731A15]"
//                           />
//                           <span>Covered Parking Included in Price</span>
//                         </label>
//                       </div>
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                       <div>
//                         <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                           Expected Monthly Rent (₹) *
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.monthlyRent}
//                           onChange={(e) => {
//                             const rent = e.target.value;
//                             updateField('monthlyRent', rent);
//                             updateField(
//                               'securityDepositAmount',
//                               String(Number(rent || 0) * formData.securityDepositMonths)
//                             );
//                           }}
//                           className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
//                             stepErrors.monthlyRent ? 'border-rose-400' : 'border-[#DDD2C0]'
//                           }`}
//                         />
//                         {stepErrors.monthlyRent && (
//                           <p className="text-xs text-rose-600 mt-1">{stepErrors.monthlyRent}</p>
//                         )}
//                       </div>

//                       <div>
//                         <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                           Maintenance Charges
//                         </label>
//                         <div className="flex gap-2">
//                           <select
//                             value={formData.rentMaintenanceType}
//                             onChange={(e) => updateField('rentMaintenanceType', e.target.value)}
//                             className="rounded-xl border border-[#DDD2C0] bg-white px-3 py-3 text-sm font-medium"
//                           >
//                             <option value="Included">Included in Rent</option>
//                             <option value="Extra">Extra Monthly</option>
//                           </select>
//                           {formData.rentMaintenanceType === 'Extra' && (
//                             <input
//                               type="number"
//                               placeholder="₹ / month"
//                               value={formData.rentMaintenanceAmount}
//                               onChange={(e) => updateField('rentMaintenanceAmount', e.target.value)}
//                               className="flex-1 rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-3 text-sm"
//                             />
//                           )}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Security Deposit (Months of Rent)
//                         </label>
//                         <div className="flex gap-2">
//                           {[1, 2, 3, 6, 10].map((m) => (
//                             <button
//                               key={m}
//                               type="button"
//                               onClick={() => {
//                                 updateField('securityDepositMonths', m);
//                                 updateField('securityDepositAmount', String(Number(formData.monthlyRent || 0) * m));
//                               }}
//                               className={`flex-1 py-2 rounded-lg text-xs font-bold border ${
//                                 formData.securityDepositMonths === m
//                                   ? 'bg-[#731A15] text-white border-[#731A15]'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1]'
//                               }`}
//                             >
//                               {m}M
//                             </button>
//                           ))}
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Total Security Deposit Amount (₹)
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.securityDepositAmount}
//                           onChange={(e) => updateField('securityDepositAmount', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2 text-sm font-bold"
//                         />
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Lock-in Period (Months)
//                         </label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.lockInMonths}
//                           onChange={(e) => updateField('lockInMonths', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Notice Period (Months)
//                         </label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.noticePeriodMonths}
//                           onChange={(e) => updateField('noticePeriodMonths', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         />
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                         Preferred Tenant Profile (Multi-Selection)
//                       </label>
//                       <div className="flex flex-wrap gap-2.5">
//                         {PREFERRED_TENANT_OPTIONS.map((tenant) => {
//                           const active = formData.preferredTenants.includes(tenant);
//                           return (
//                             <button
//                               key={tenant}
//                               type="button"
//                               onClick={() => toggleArrayItem('preferredTenants', tenant)}
//                               className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
//                                 active
//                                   ? 'bg-[#731A15] text-white border-[#731A15]'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                               }`}
//                             >
//                               {active && <Check className="w-3.5 h-3.5" />}
//                               <span>{tenant}</span>
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             )}

//             {/* =====================================================================
//                 STEP 4: AMENITIES & INSIGHTS
//             ====================================================================== */}
//             {currentStep === 4 && (
//               <div className="space-y-8">
//                 {/* Utilities & Power Backup (Dark Brown #3E2723 selected color) */}
//                 <div className="space-y-4">
//                   <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34]">
//                     Utilities & Power Backup
//                   </h3>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                         Power Backup
//                       </label>
//                       <div className="grid grid-cols-3 gap-2">
//                         {['None', 'Partial', '100% Full'].map((pb) => (
//                           <button
//                             key={pb}
//                             type="button"
//                             onClick={() => updateField('powerBackup', pb)}
//                             style={
//                               formData.powerBackup === pb
//                                 ? { backgroundColor: '#3E2723', borderColor: '#3E2723', color: '#FFFFFF' }
//                                 : undefined
//                             }
//                             className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
//                               formData.powerBackup === pb
//                                 ? 'bg-[#3E2723] text-white border-[#3E2723] shadow-sm'
//                                 : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#3E2723]'
//                             }`}
//                           >
//                             {pb}
//                           </button>
//                         ))}
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                         Water Supply Availability
//                       </label>
//                       <div className="grid grid-cols-2 gap-2">
//                         {WATER_SUPPLY_OPTIONS.map((ws) => (
//                           <button
//                             key={ws}
//                             type="button"
//                             onClick={() => updateField('waterSupply', ws)}
//                             style={
//                               formData.waterSupply === ws
//                                 ? { backgroundColor: '#3E2723', borderColor: '#3E2723', color: '#FFFFFF' }
//                                 : undefined
//                             }
//                             className={`py-2.5 px-2.5 rounded-xl text-xs font-semibold border transition ${
//                               formData.waterSupply === ws
//                                 ? 'bg-[#3E2723] text-white border-[#3E2723] shadow-sm'
//                                 : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#3E2723]'
//                             }`}
//                           >
//                             {ws}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   </div>

//                   <label className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] cursor-pointer">
//                     <input
//                       type="checkbox"
//                       checked={formData.pipedGas}
//                       onChange={(e) => updateField('pipedGas', e.target.checked)}
//                       className="w-4 h-4 rounded text-[#731A15]"
//                     />
//                     <span className="text-sm font-semibold text-[#3A3D3E]">
//                       Piped Gas Connection Installed
//                     </span>
//                   </label>
//                 </div>

//                 {/* Security & Access */}
//                 <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
//                   <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34] flex items-center gap-1.5">
//                     <Shield className="w-4 h-4 text-[#731A15]" /> Security & Access Control
//                   </h3>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//                     {SECURITY_OPTIONS.map((sec) => {
//                       const checked = formData.securityFeatures.includes(sec);
//                       return (
//                         <button
//                           key={sec}
//                           type="button"
//                           onClick={() => toggleArrayItem('securityFeatures', sec)}
//                           className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
//                             checked
//                               ? 'bg-[#FBF8F3] border-[#9B7B34] text-[#731A15]'
//                               : 'bg-white border-[#E8DFD1] text-[#4A4D4E] hover:bg-[#FAF7F2]'
//                           }`}
//                         >
//                           <CheckCircle2
//                             className={`w-4 h-4 shrink-0 ${checked ? 'text-[#9B7B34]' : 'text-[#D6CFC2]'}`}
//                           />
//                           <span>{sec}</span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Lifestyle & Society Amenities */}
//                 <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
//                   <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34]">
//                     Lifestyle & Society Amenities
//                   </h3>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//                     {LIFESTYLE_OPTIONS.map((item) => {
//                       const checked = formData.lifestyleFeatures.includes(item);
//                       return (
//                         <button
//                           key={item}
//                           type="button"
//                           onClick={() => toggleArrayItem('lifestyleFeatures', item)}
//                           className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
//                             checked
//                               ? 'bg-[#FBF8F3] border-[#9B7B34] text-[#731A15]'
//                               : 'bg-white border-[#E8DFD1] text-[#4A4D4E] hover:bg-[#FAF7F2]'
//                           }`}
//                         >
//                           <CheckCircle2
//                             className={`w-4 h-4 shrink-0 ${checked ? 'text-[#9B7B34]' : 'text-[#D6CFC2]'}`}
//                           />
//                           <span>{item}</span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Ventilation, Noise & Multi-Selection Pet Accommodation */}
//                 <div className="space-y-4 pt-4 border-t border-[#E8DFD1]">
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                         Cross-Ventilation Rating
//                       </label>
//                       <select
//                         value={formData.crossVentilation}
//                         onChange={(e) => updateField('crossVentilation', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['High', 'Moderate', 'Low'].map((v) => (
//                           <option key={v} value={v}>
//                             {v}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5 flex items-center gap-1">
//                         <Volume2 className="w-3.5 h-3.5 text-[#9B7B34]" /> Ambient Noise Level
//                       </label>
//                       <select
//                         value={formData.ambientNoise}
//                         onChange={(e) => updateField('ambientNoise', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['Quiet Residential', 'Moderate Traffic', 'Lively Main Road'].map((n) => (
//                           <option key={n} value={n}>
//                             {n}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-[#4A4D4E] mb-2 flex items-center gap-1">
//                       <PawPrint className="w-3.5 h-3.5 text-[#9B7B34]" /> Pet Accommodation / Pet-Friendly Policy (Multi-Selection)
//                     </label>
//                     <div className="flex flex-wrap gap-2">
//                       {PET_ACCOMMODATION_OPTIONS.map((petOption) => {
//                         const selected = Array.isArray(formData.petPolicy)
//                           ? formData.petPolicy.includes(petOption)
//                           : formData.petPolicy === petOption;
//                         return (
//                           <button
//                             key={petOption}
//                             type="button"
//                             onClick={() => toggleArrayItem('petPolicy', petOption)}
//                             className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
//                               selected
//                                 ? 'bg-[#731A15] text-white border-[#731A15]'
//                                 : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             {selected && <Check className="w-3.5 h-3.5" />}
//                             <span>{petOption}</span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Neighborhood Micro-Insights */}
//                 <div className="space-y-4 pt-4 border-t border-[#E8DFD1]">
//                   <h3 className="text-base font-bold text-[#731A15] flex items-center gap-2">
//                     <Heart className="w-4 h-4 text-[#9B7B34]" />
//                     Neighborhood Micro-Insights
//                   </h3>

//                   <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                     {[
//                       { key: 'walkMetroMins', label: 'Near Metro / Transit', icon: Train },
//                       { key: 'walkGroceryMins', label: 'Near Grocery Store', icon: ShoppingBag },
//                       { key: 'walkParkMins', label: 'Near Public Park', icon: Trees },
//                       { key: 'walkHospitalMins', label: 'Near Hospital', icon: Stethoscope },
//                       { key: 'walkSchoolMins', label: 'Near School', icon: School },
//                       { key: 'walkBankMins', label: 'Near Bank', icon: Landmark },
//                     ].map((item) => {
//                       const Icon = item.icon;
//                       return (
//                         <div key={item.key} className="p-3 rounded-xl border border-[#E8DFD1] bg-white">
//                           <span className="text-xs font-semibold text-[#3A3D3E] flex items-center gap-1.5 mb-1.5">
//                             <Icon className="w-3.5 h-3.5 text-[#9B7B34]" /> {item.label}
//                           </span>
//                           <div className="flex items-center gap-1.5">
//                             <input
//                               type="number"
//                               min="1"
//                               value={formData[item.key]}
//                               onChange={(e) => updateField(item.key, e.target.value)}
//                               className="w-16 rounded-lg border border-[#DDD2C0] px-2.5 py-1 text-sm font-bold"
//                             />
//                             <span className="text-xs text-[#4A4D4E]">mins</span>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>

//                   <div>
//                     <label className="block text-xs font-bold text-[#3A3D3E] mb-1.5">
//                       Property Highlight Note
//                     </label>
//                     <textarea
//                       rows={3}
//                       placeholder="Share daily-life highlights about this property and neighborhood..."
//                       value={formData.ownerPersonalNote}
//                       onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
//                       className="w-full rounded-2xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* =====================================================================
//                 STEP 5: MEDIA & PUBLISH
//             ====================================================================== */}
//             {currentStep === 5 && (
//               <div className="space-y-8">
//                 <div className="space-y-4">
//                   <div className="flex flex-wrap items-center justify-between gap-2">
//                     <div>
//                       <h3 className="text-base font-bold text-[#731A15]">Categorized Property Photos</h3>
//                       <p className="text-xs text-[#4A4D4E]">
//                         Clear photos across rooms and views help buyers and tenants decide faster.
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={handleLoadSamplePhotos}
//                       className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FBF8F3] text-[#731A15] hover:bg-[#EFE0C4] text-xs font-semibold border border-[#DFC99B] transition"
//                     >
//                       <Sparkles className="w-3.5 h-3.5 text-[#9B7B34]" /> Auto-Fill Sample Photos
//                     </button>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                     {PHOTO_CATEGORIES.map((cat) => {
//                       const uploaded = formData.photos[cat.key];
//                       return (
//                         <div
//                           key={cat.key}
//                           className="group relative rounded-2xl border-2 border-dashed border-[#DFC99B] hover:border-[#731A15] bg-[#FAF7F2] overflow-hidden transition"
//                         >
//                           {uploaded ? (
//                             <div className="relative h-40">
//                               <img
//                                 src={uploaded.url}
//                                 alt={cat.label}
//                                 className="w-full h-full object-cover"
//                               />
//                               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-between p-3">
//                                 <div className="flex justify-between items-center">
//                                   <span className="px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs font-semibold">
//                                     {cat.label}
//                                   </span>
//                                   <button
//                                     type="button"
//                                     onClick={() => {
//                                       const copy = { ...formData.photos };
//                                       delete copy[cat.key];
//                                       updateField('photos', copy);
//                                     }}
//                                     className="p-1.5 rounded-lg bg-[#731A15] text-white hover:bg-[#57120E]"
//                                     title="Remove photo"
//                                   >
//                                     <X className="w-3.5 h-3.5" />
//                                   </button>
//                                 </div>
//                                 <span className="text-[11px] text-[#F6DC96] font-medium truncate">
//                                   ✓ {uploaded.name}
//                                 </span>
//                               </div>
//                             </div>
//                           ) : (
//                             <label className="h-40 flex flex-col items-center justify-center p-4 text-center cursor-pointer">
//                               <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-[#E8DFD1] flex items-center justify-center text-[#731A15] mb-2 group-hover:scale-105 transition">
//                                 <Upload className="w-5 h-5" />
//                               </div>
//                               <span className="text-xs font-bold text-[#3A3D3E]">{cat.label}</span>
//                               <span className="text-[11px] text-[#6B6E70] mt-0.5">Click to upload JPG/PNG</span>
//                               <input
//                                 type="file"
//                                 accept="image/*"
//                                 onChange={(e) => handlePhotoUpload(cat.key, e.target.files?.[0])}
//                                 className="hidden"
//                               />
//                             </label>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <div className="pt-4 border-t border-[#E8DFD1]">
//                   <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5 flex items-center gap-2">
//                     <Video className="w-4 h-4 text-[#9B7B34]" />
//                     Video Walkthrough / 360° Virtual Tour Link (Optional)
//                   </label>
//                   <input
//                     type="url"
//                     placeholder="https://youtube.com/watch?v=... or virtual tour link"
//                     value={formData.videoTourUrl}
//                     onChange={(e) => updateField('videoTourUrl', e.target.value)}
//                     className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                   />
//                 </div>
//               </div>
//             )}

//             {/* WIZARD FOOTER NAVIGATION (5 STEPS) */}
//             <div className="mt-8 pt-6 border-t border-[#E8DFD1] flex items-center justify-between gap-4">
//               <button
//                 type="button"
//                 onClick={handlePrev}
//                 disabled={currentStep === 1}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DDD2C0] text-[#3A3D3E] font-semibold text-sm hover:bg-[#FAF7F2] disabled:opacity-40 disabled:pointer-events-none transition"
//               >
//                 <ChevronLeft className="w-4 h-4" />
//                 <span>Previous</span>
//               </button>

//               <div className="flex items-center gap-3">
//                 {currentStep < 5 ? (
//                   <button
//                     type="button"
//                     onClick={handleNext}
//                     className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#731A15] text-white font-semibold text-sm hover:bg-[#57120E] shadow-sm transition"
//                   >
//                     <span>Save & Continue</span>
//                     <ChevronRight className="w-4 h-4" />
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={handleFinalSubmit}
//                     className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#731A15] text-white font-bold text-sm hover:bg-[#57120E] shadow-md transition"
//                   >
//                     <CheckCircle2 className="w-4 h-4 text-[#F6DC96]" />
//                     <span>Publish Property Listing</span>
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* LIVE LISTING PREVIEW MODAL */}
//       {showPreview && (
//         <LivePreviewModal
//           formData={formData}
//           wfhScore={wfhScore}
//           pricePerSqFt={pricePerSqFt}
//           loanSummary={loanSummary}
//           onClose={() => setShowPreview(false)}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================================
// // LIVE LISTING PREVIEW MODAL COMPONENT
// // ============================================================================
// function LivePreviewModal({ formData, wfhScore, pricePerSqFt, loanSummary, onClose }) {
//   const firstPhoto =
//     Object.values(formData.photos)[0]?.url ||
//     'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';

//   const configLabel =
//     formData.configuration === 'Custom' ? formData.customConfig || 'Custom' : formData.configuration;

//   const petLabel = Array.isArray(formData.petPolicy)
//     ? formData.petPolicy.join(', ') || 'Not Specified'
//     : formData.petPolicy;

//   return (
//     <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
//       <div className="bg-[#FFFDF9] w-full max-w-4xl rounded-3xl shadow-2xl border border-[#E8DFD1] overflow-hidden my-8">
//         <div className="bg-[#4E100C] text-white px-6 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-2.5">
//             <Eye className="w-4 h-4 text-[#F6DC96]" />
//             <span className="text-sm font-bold">ZERO BRIKS — Live Listing Preview</span>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>

//         <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-8 space-y-6">
//           <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#FAF7F2]">
//             <img src={firstPhoto} alt="Property Cover" className="w-full h-full object-cover" />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

//             <div className="absolute top-4 left-4 flex flex-wrap gap-2">
//               <span className="px-3 py-1 rounded-full bg-[#731A15] text-white text-xs font-bold shadow">
//                 {formData.listingType}
//               </span>
//               <span className="px-3 py-1 rounded-full bg-black/75 text-[#F6DC96] border border-[#C6A14A]/40 text-xs font-bold shadow flex items-center gap-1">
//                 <Wifi className="w-3.5 h-3.5" /> Score: {wfhScore}/100
//               </span>
//             </div>

//             <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 text-white">
//               <div>
//                 <h2 className="text-xl sm:text-2xl font-extrabold text-white">
//                   {configLabel} {formData.propertySubType} in {formData.projectName || 'Your Society'}
//                 </h2>
//                 <p className="text-xs sm:text-sm text-[#F7E8C8] flex items-center gap-1 mt-1">
//                   <MapPin className="w-3.5 h-3.5 text-[#F6DC96]" />
//                   {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
//                   {formData.locality || 'Locality'}, {formData.city}
//                   {formData.nearLandmark ? ` • Near ${formData.nearLandmark}` : ''}
//                 </p>
//               </div>

//               <div className="bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2.5 rounded-2xl text-right">
//                 <span className="text-xl sm:text-2xl font-extrabold block leading-none">
//                   {formData.listingType === 'For Sale'
//                     ? formatCurrency(formData.expectedPrice)
//                     : `${formatCurrency(formData.monthlyRent)}/mo`}
//                 </span>
//                 <span className="text-[11px] text-[#F7E8C8] mt-1 block">
//                   {formData.listingType === 'For Sale'
//                     ? `₹${pricePerSqFt.toLocaleString('en-IN')}/sq.ft • Est. EMI ${formatCurrency(loanSummary.emi)}/mo`
//                     : `Deposit: ${formatCurrency(formData.securityDepositAmount)}`}
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Carpet / Super Area</span>
//               <span className="font-bold text-[#3A3D3E]">
//                 {formData.carpetArea} / {formData.superBuiltUpArea} {formData.areaUnit}
//               </span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Furnishing</span>
//               <span className="font-bold text-[#3A3D3E]">{formData.furnishingStatus}</span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Entrance Facing</span>
//               <span className="font-bold text-[#3A3D3E]">{formData.entranceFacing}</span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Parking</span>
//               <span className="font-bold text-[#3A3D3E]">
//                 {formData.coveredCarParking} Car {formData.evCharging ? '(EV Ready)' : ''}
//               </span>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//             <div className="rounded-2xl border border-[#DFC99B] bg-[#FBF8F3] p-5 space-y-3">
//               <h4 className="text-sm font-bold text-[#731A15]">Utilities, Furnishings & Policies</h4>
//               <div className="flex flex-wrap gap-2 text-xs">
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   Power: {formData.powerBackup}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   Water: {formData.waterSupply}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   {formData.ambientNoise}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   Pets: {petLabel}
//                 </span>
//               </div>
//               {formData.preferredTenants.length > 0 && (
//                 <p className="text-xs text-[#4A4D4E]">
//                   <strong className="text-[#731A15]">Preferred Tenants:</strong> {formData.preferredTenants.join(', ')}
//                 </p>
//               )}
//               {formData.furnishingStatus !== 'Unfurnished' && formData.furnishingItems.length > 0 && (
//                 <p className="text-xs text-[#4A4D4E] pt-1">
//                   <strong className="text-[#731A15]">Furnishings:</strong> {formData.furnishingItems.join(', ')}
//                 </p>
//               )}
//             </div>

//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-5 space-y-3">
//               <h4 className="text-sm font-bold text-[#731A15]">Neighborhood & Highlights</h4>
//               <p className="text-xs text-[#3A3D3E] italic leading-relaxed">
//                 “{formData.ownerPersonalNote || 'Convenient neighborhood connectivity.'}”
//               </p>
//               <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-[#731A15] pt-1">
//                 <span>Metro: {formData.walkMetroMins} mins</span>
//                 <span>Grocery: {formData.walkGroceryMins} mins</span>
//                 <span>Park: {formData.walkParkMins} mins</span>
//                 <span>School: {formData.walkSchoolMins} mins</span>
//                 <span>Bank: {formData.walkBankMins} mins</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-end">
//             <button
//               onClick={onClose}
//               className="px-5 py-2.5 rounded-xl bg-[#731A15] hover:bg-[#57120E] text-white font-bold text-xs sm:text-sm transition"
//             >
//               Back to Form Editor
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }






// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   Building2, MapPin, LayoutGrid, IndianRupee, Sparkles, Camera,
//   CheckCircle2, ChevronRight, ChevronLeft, Eye, Wifi,
//   Volume2, PawPrint, Upload, Plus, Minus,
//   Car, Compass, Trees, Shield,
//   Heart, X, Download, Check, Train, ShoppingBag, Stethoscope,
//   Video, RotateCcw, School, Landmark, TrendingUp, Zap
// } from 'lucide-react';

// // --- CONSTANTS & OPTIONS (5 STEPS) ---
// const STEPS = [
//   { id: 1, title: 'Basic Information', subtitle: 'Type, property address & floor', icon: MapPin },
//   {
//     id: 2,
//     title: 'Property Configuration & Specifications',
//     subtitle: 'Specify your property configuration, area, room details and furnishing status.',
//     icon: LayoutGrid,
//   },
//   { id: 3, title: 'Pricing & Loan Builder', subtitle: 'Financials & EMI builder', icon: IndianRupee },
//   {
//     id: 4,
//     title: 'Amenities & Insights',
//     subtitle: 'Society & neighborhood • Amenities & Facilities — Select available property amenities, utilities, security features and neighborhood facilities.',
//     icon: Sparkles,
//   },
//   { id: 5, title: 'Media & Publish', subtitle: 'Photos, video & go live', icon: Camera },
// ];

// const LIST_ON_ZEROBRIKS_BENEFITS = [
//   {
//     title: 'Zero Brokerage',
//     description: 'Direct deals, no middlemen',
//     icon: Shield,
//   },
//   {
//     title: 'Genuine Interest',
//     description: 'Connect with verified buyers & tenants',
//     icon: Heart,
//   },
//   {
//     title: 'Verified Leads',
//     description: 'Only genuine enquiries reach you',
//     icon: CheckCircle2,
//   },
//   {
//     title: 'Greater Visibility',
//     description: 'High exposure across multiple cities',
//     icon: TrendingUp,
//   },
//   {
//     title: 'Track & Manage',
//     description: 'Easily manage your listing and enquiries',
//     icon: LayoutGrid,
//   },
//   {
//     title: 'Quick & Easy Listing',
//     description: 'List your property in just a few steps',
//     icon: Zap,
//   },
// ];

// const ZEROBRIKS_STATS = [
//   { value: '30K+', label: 'Active Users' },
//   { value: '7K+', label: 'Properties Listed' },
//   { value: '8+', label: 'Cities' },
// ];

// const SUB_TYPES_BY_CATEGORY = {
//   Residential: ['Flat / Apartment', 'Independent House', 'Villa', 'Builder Floor', 'Studio', 'Penthouse'],
//   Commercial: ['Office Space', 'Retail Shop', 'Showroom', 'Co-working Space'],
//   Industrial: ['Warehouse', 'Industrial Shed', 'Factory'],
//   'Land / Plot': ['Residential Plot', 'Commercial Land', 'Agricultural Land'],
// };

// const AGE_OF_PROPERTY_OPTIONS = [
//   'New Construction',
//   'Less than 1 Year',
//   '1–5 Years',
//   '5–10 Years',
//   '10–15 Years',
//   '15–20 Years',
//   'Above 20 Years',
// ];

// const PREFERRED_TENANT_OPTIONS = [
//   'Family Only',
//   'Bachelor (Male)',
//   'Bachelor (Female)',
//   'Working Professionals',
//   'Anyone / No Preference',
//   'Company Lease / Corporate Guest House',
// ];

// const PET_ACCOMMODATION_OPTIONS = [
//   'Dogs & Cats Allowed',
//   'Allowed',
//   'Not Allowed',
//   'Owner Approval Required',
// ];

// const WATER_SUPPLY_OPTIONS = [
//   'Municipal Water',
//   'Borewell Water',
//   '24×7 Water Supply',
//   'Both Municipal & Borewell',
// ];

// const FURNISHING_ITEMS = [
//   'Modular Kitchen',
//   'Wardrobes',
//   'Air Conditioners (AC)',
//   'Beds',
//   'Sofa Set',
//   'Dining Table',
//   'Refrigerator',
//   'Washing Machine',
//   'Water Purifier (RO)',
//   'Geysers',
// ];

// const OVERLOOKING_OPTIONS = [
//   'Main Road',
//   'Park / Garden',
//   'Swimming Pool',
//   'Clubhouse',
//   'City Skyline',
//   'Internal Courtyard',
// ];

// const SECURITY_OPTIONS = [
//   'Gated Community',
//   '24/7 Security Guard',
//   'CCTV Surveillance',
//   'Video Door Phone',
//   'Biometric / Smart Lock',
//   'Intercom Facility',
// ];

// const LIFESTYLE_OPTIONS = [
//   'Lift / Elevator',
//   'Clubhouse',
//   'Swimming Pool',
//   'Gymnasium',
//   'Children’s Play Area',
//   'Rainwater Harvesting',
//   'Waste Disposal',
//   'Jogging Track',
//   'Visitor Parking',
// ];

// const PHOTO_CATEGORIES = [
//   { key: 'livingRoom', label: 'Living Room', sample: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80' },
//   { key: 'masterBedroom', label: 'Master Bedroom', sample: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80' },
//   { key: 'kitchen', label: 'Kitchen', sample: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' },
//   { key: 'bathrooms', label: 'Bathrooms', sample: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
//   { key: 'balconyView', label: 'Balcony View', sample: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
//   { key: 'exterior', label: 'Building Exterior', sample: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
//   { key: 'floorPlan', label: 'Floor Plan', sample: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80' },
// ];

// const INITIAL_DATA = {
//   // Step 1: Basic Information
//   listingType: 'For Sale',
//   propertyCategory: 'Residential',
//   propertySubType: 'Flat / Apartment',
//   projectName: '',
//   propertyAddress: '',
//   nearLandmark: '',
//   city: 'Pune',
//   locality: '',
//   pinCode: '',
//   floorNumber: '7',
//   totalFloors: '14',
//   wingName: 'Tower B',

//   // Step 2: Property Configuration & Specifications
//   configuration: '3 BHK',
//   customConfig: '',
//   areaUnit: 'sq. ft.',
//   carpetArea: '1250',
//   builtUpArea: '1480',
//   superBuiltUpArea: '1776', // 1480 + 20%
//   bedrooms: 3,
//   bathrooms: 3,
//   balconies: 2,
//   servantRoom: false,
//   studyRoom: true,
//   poojaRoom: true,
//   storeRoom: false,
//   furnishingStatus: 'Semi-Furnished',
//   selectedFurnishingDropdown: 'Modular Kitchen',
//   furnishingItems: ['Modular Kitchen', 'Wardrobes', 'Air Conditioners (AC)', 'Water Purifier (RO)', 'Geysers'],
//   propertyAge: '1–5 Years',
//   availableFrom: '2026-12-15',
//   entranceFacing: 'East',
//   preferredTenants: ['Family Only', 'Working Professionals'],
//   overlooking: ['Park / Garden', 'Swimming Pool'],
//   coveredCarParking: 2,
//   coveredBikeParking: 1,
//   openParking: 0,
//   evCharging: true,

//   // Step 3: Pricing & Loan Builder
//   expectedPrice: '14500000',
//   priceNegotiable: true,
//   maintenanceAmount: '4500',
//   maintenanceFrequency: 'Monthly',
//   clubMembershipIncluded: true,
//   parkingChargesIncluded: true,
//   loanAmount: '10000000',
//   loanInterestRate: '8.5',
//   loanTenureYears: '20',

//   // Rent / Lease / PG
//   monthlyRent: '42000',
//   rentMaintenanceType: 'Extra',
//   rentMaintenanceAmount: '4500',
//   securityDepositAmount: '126000',
//   securityDepositMonths: 3,
//   lockInMonths: '6',
//   noticePeriodMonths: '2',

//   // Step 4: Amenities & Insights
//   powerBackup: '100% Full',
//   waterSupply: 'Both Municipal & Borewell',
//   pipedGas: true,
//   securityFeatures: ['Gated Community', '24/7 Security Guard', 'CCTV Surveillance', 'Video Door Phone'],
//   lifestyleFeatures: ['Lift / Elevator', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Children’s Play Area', 'Rainwater Harvesting'],
//   crossVentilation: 'High',
//   ambientNoise: 'Quiet Residential',
//   petPolicy: ['Dogs & Cats Allowed'],
//   walkMetroMins: '4',
//   walkGroceryMins: '3',
//   walkParkMins: '2',
//   walkHospitalMins: '10',
//   walkSchoolMins: '5',
//   walkBankMins: '4',
//   ownerPersonalNote: 'Waking up to birdsong overlooking the central podium garden while being 4 minutes from the Metro station makes this home extraordinarily peaceful yet super connected.',

//   // Step 5: Media & Publish
//   photos: {},
//   videoTourUrl: '',
// };

// // --- HELPER FUNCTIONS ---
// const formatCurrency = (val) => {
//   const num = Number(val);
//   if (!num || isNaN(num)) return '₹0';
//   if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
//   if (num >= 100000) return `₹${(num / 100000).toFixed(2)} Lac`;
//   return `₹${num.toLocaleString('en-IN')}`;
// };

// export default function App() {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(INITIAL_DATA);
//   const [showPreview, setShowPreview] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSaved, setLastSaved] = useState('Just now');
//   const [stepErrors, setStepErrors] = useState({});

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       const now = new Date();
//       setLastSaved(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
//     }, 800);
//     return () => clearTimeout(timer);
//   }, [formData]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   // Auto-calculate Super Built-up Area as Built-up Area + 20%
//   const handleBuiltUpAreaChange = (val) => {
//     const numeric = Number(val);
//     const calculatedSuper = val && !isNaN(numeric) && numeric > 0
//       ? String(Math.round(numeric * 1.2))
//       : '';
//     setFormData((prev) => ({
//       ...prev,
//       builtUpArea: val,
//       superBuiltUpArea: calculatedSuper,
//     }));
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = Array.isArray(prev[field]) ? prev[field] : [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   // Calculate Property Readiness Score (0 - 100)
//   const wfhScore = useMemo(() => {
//     let score = 45;
//     if (formData.studyRoom) score += 15;
//     if (formData.powerBackup === '100% Full') score += 20;
//     else if (formData.powerBackup === 'Partial') score += 10;
//     if (formData.ambientNoise === 'Quiet Residential') score += 10;
//     if (formData.crossVentilation === 'High') score += 10;
//     return Math.min(100, score);
//   }, [
//     formData.studyRoom,
//     formData.powerBackup,
//     formData.ambientNoise,
//     formData.crossVentilation,
//   ]);

//   // Calculate Price per sq. ft.
//   const pricePerSqFt = useMemo(() => {
//     const price = Number(formData.expectedPrice);
//     const area = Number(formData.carpetArea) || Number(formData.builtUpArea);
//     if (!price || !area) return 0;
//     const areaInSqFt = formData.areaUnit === 'sq. m.' ? area * 10.7639 : area;
//     return Math.round(price / areaInSqFt);
//   }, [formData.expectedPrice, formData.carpetArea, formData.builtUpArea, formData.areaUnit]);

//   // Loan Builder EMI Calculation
//   const loanSummary = useMemo(() => {
//     const principal = Math.max(0, Number(formData.loanAmount) || 0);
//     const annualRate = Math.max(0, Number(formData.loanInterestRate) || 0);
//     const years = Math.max(1, Number(formData.loanTenureYears) || 1);
//     const months = years * 12;
//     const monthlyRate = annualRate / 12 / 100;

//     if (!principal) {
//       return { emi: 0, totalInterest: 0, totalPayable: 0 };
//     }
//     if (monthlyRate === 0) {
//       const emi = Math.round(principal / months);
//       return { emi, totalInterest: 0, totalPayable: principal };
//     }

//     const factor = Math.pow(1 + monthlyRate, months);
//     const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
//     const totalPayable = emi * months;
//     const totalInterest = Math.max(0, totalPayable - principal);
//     return { emi, totalInterest, totalPayable };
//   }, [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]);

//   // Overall completion percentage across 5 steps
//   const completionPercent = useMemo(() => {
//     let filled = 0;
//     const checks = [
//       formData.projectName,
//       formData.locality,
//       formData.carpetArea,
//       formData.listingType === 'For Sale' ? formData.expectedPrice : formData.monthlyRent,
//       formData.preferredTenants.length > 0,
//       formData.ownerPersonalNote,
//       Object.keys(formData.photos).length > 0,
//     ];
//     checks.forEach((c) => {
//       if (c) filled++;
//     });
//     return Math.round((filled / checks.length) * 100);
//   }, [formData]);

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: {
//             url: ev.target.result,
//             name: file.name,
//           },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = {
//         url: cat.sample,
//         name: `${cat.key}_sample.jpg`,
//       };
//     });
//     updateField('photos', sampleMap);
//   };

//   const isVillaOrBungalow = ['Villa', 'Independent House'].includes(formData.propertySubType);

//   // Step Validation for 5 Steps
//   const validateStep = (step) => {
//     const errors = {};
//     if (step === 1) {
//       if (!formData.projectName.trim()) errors.projectName = 'Project or building name is required';
//       if (!formData.locality.trim()) errors.locality = 'Locality or sector is required';
//       if (isVillaOrBungalow && !formData.propertyAddress.trim()) {
//         errors.propertyAddress = 'Property address is required for Villa / Bungalow';
//       }
//     }
//     if (step === 2) {
//       if (!formData.carpetArea || Number(formData.carpetArea) <= 0) {
//         errors.carpetArea = 'Please enter valid carpet area';
//       }
//     }
//     if (step === 3) {
//       if (formData.listingType === 'For Sale' && (!formData.expectedPrice || Number(formData.expectedPrice) <= 0)) {
//         errors.expectedPrice = 'Expected sale price is required';
//       }
//       if (formData.listingType !== 'For Sale' && (!formData.monthlyRent || Number(formData.monthlyRent) <= 0)) {
//         errors.monthlyRent = 'Monthly rent is required';
//       }
//     }
//     setStepErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleNext = () => {
//     if (validateStep(currentStep)) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const downloadJsonSchema = () => {
//     const payload = {
//       ...formData,
//       computedMetrics: {
//         readinessScore: wfhScore,
//         pricePerSqFt: formData.listingType === 'For Sale' ? pricePerSqFt : null,
//         estimatedMonthlyEmi: loanSummary.emi,
//         submittedAt: new Date().toISOString(),
//       },
//     };
//     const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `zero-briks-listing-${formData.projectName.toLowerCase().replace(/\s+/g, '-') || 'draft'}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // --- SUBMITTED CONFIRMATION VIEW ---
//   if (isSubmitted) {
//     return (
//       <div className="min-h-screen bg-[#FAF7F2] text-[#3A3D3E] py-10 px-4 sm:px-6">
//         <div className="max-w-3xl mx-auto bg-[#FFFDF9] rounded-3xl shadow-xl border border-[#E8DFD1] overflow-hidden">
//           <div className="bg-gradient-to-r from-[#4E100C] via-[#731A15] to-[#9B7B34] p-8 text-white text-center">
//             <div className="w-16 h-16 bg-white/15 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#E5C16C]/40">
//               <CheckCircle2 className="w-10 h-10 text-[#F6DC96]" />
//             </div>
//             <h1 className="text-2xl sm:text-3xl font-bold">ZEROBRIKS Listing Published!</h1>
//             <p className="text-[#F7E8C8] mt-2 text-sm sm:text-base">
//               Your property at <span className="font-semibold text-white">{formData.projectName || 'Your Residence'}</span> is now live.
//             </p>
//           </div>

//           <div className="p-6 sm:p-8 space-y-6">
//             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//               <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
//                 <span className="text-xs text-[#4A4D4E] block">Listing Type</span>
//                 <span className="font-bold text-[#731A15]">{formData.listingType}</span>
//               </div>
//               <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
//                 <span className="text-xs text-[#4A4D4E] block">Configuration</span>
//                 <span className="font-bold text-[#3A3D3E]">
//                   {formData.configuration === 'Custom' ? formData.customConfig : formData.configuration}
//                 </span>
//               </div>
//               <div className="bg-[#FBF6EC] p-4 rounded-2xl border border-[#DFC99B]">
//                 <span className="text-xs text-[#9B7B34] block">Readiness Score</span>
//                 <span className="font-bold text-[#731A15]">{wfhScore}/100</span>
//               </div>
//             </div>

//             <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8DFD1] space-y-2 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Headline Quote:</span>
//                 <span className="font-semibold text-[#731A15]">
//                   {formData.listingType === 'For Sale'
//                     ? `${formatCurrency(formData.expectedPrice)} (${formatCurrency(pricePerSqFt)}/sq.ft)`
//                     : `${formatCurrency(formData.monthlyRent)} / month`}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Property Address:</span>
//                 <span className="font-medium text-[#3A3D3E]">
//                   {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
//                   {formData.locality}, {formData.city}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Est. Loan EMI:</span>
//                 <span className="font-semibold text-[#9B7B34]">{formatCurrency(loanSummary.emi)} / month</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#4A4D4E]">Photos Uploaded:</span>
//                 <span className="font-medium text-[#3A3D3E]">{Object.keys(formData.photos).length} / 7 categories</span>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-3 justify-center pt-2">
//               <button
//                 onClick={() => setShowPreview(true)}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#57120E] transition shadow-sm"
//               >
//                 <Eye className="w-4 h-4" /> View Live Buyer Card
//               </button>
//               <button
//                 onClick={downloadJsonSchema}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4A4D4E] text-white font-semibold hover:bg-[#323435] transition shadow-sm"
//               >
//                 <Download className="w-4 h-4" /> Export Listing JSON
//               </button>
//               <button
//                 onClick={() => {
//                   setIsSubmitted(false);
//                   setCurrentStep(1);
//                 }}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#9B7B34] text-[#731A15] font-semibold hover:bg-[#FBF8F3] transition"
//               >
//                 <RotateCcw className="w-4 h-4" /> Edit Listing
//               </button>
//             </div>
//           </div>
//         </div>

//         {showPreview && (
//           <LivePreviewModal
//             formData={formData}
//             wfhScore={wfhScore}
//             pricePerSqFt={pricePerSqFt}
//             loanSummary={loanSummary}
//             onClose={() => setShowPreview(false)}
//           />
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#FAF7F2] text-[#3A3D3E] font-sans pb-16">
//       {/* TOP HEADER BAR (KEPT FULL WIDTH AS-IS) */}
//       <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur border-b border-[#E8DFD1]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#731A15] to-[#9B7B34] flex items-center justify-center text-white shadow-sm">
//               <Building2 className="w-5 h-5" />
//             </div>
//             <div>
//               <span className="font-bold text-[#731A15] text-base sm:text-lg tracking-tight block leading-none">
//                 ZERO <span className="text-[#9B7B34]">BRIKS</span>
//               </span>
//               <span className="text-xs text-[#4A4D4E] hidden sm:inline">
//                 Your Digital Agent.
//               </span>
//             </div>
//           </div>

//           <div className="flex items-center gap-3 sm:gap-4">
//             <div className="hidden md:flex items-center gap-1.5 text-xs text-[#4A4D4E] bg-[#FBF8F3] border border-[#E8DFD1] px-3 py-1.5 rounded-full">
//               <Check className="w-3.5 h-3.5 text-[#9B7B34]" />
//               <span>Draft saved {lastSaved}</span>
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowPreview(true)}
//               className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#FBF8F3] text-[#731A15] hover:bg-[#F5EBD6] border border-[#DFC99B] font-semibold text-xs sm:text-sm transition"
//             >
//               <Eye className="w-4 h-4" />
//               <span>Live Listing Preview</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* UPPER STEPPER DASHBOARD (KEPT WIDE AS-IS) */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
//         <section className="bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-4 sm:p-5 space-y-3.5">
//           <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[#E8DFD1]">
//             <div className="flex items-center gap-3">
//               <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FBF8F3] text-[#731A15] border border-[#DFC99B]">Listing Progress</span>
//               <span className="text-xs font-bold uppercase tracking-wider text-[#4A4D4E]">
//                 {completionPercent}% Complete
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-xs">
//               <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#2D0C0A] via-[#731A15] to-[#9B7B34] text-white font-bold flex items-center gap-1.5 shadow-xs">
                
//                 <span>Property Score: {wfhScore}/100</span>
//               </span>
//             </div>
//           </div>

//           <div className="w-full h-1.5 bg-[#FAF7F2] rounded-full overflow-hidden">
//             <div
//               className="h-full bg-gradient-to-r from-[#731A15] to-[#9B7B34] transition-all duration-500"
//               style={{ width: `${completionPercent}%` }}
//             />
//           </div>

//           <nav aria-label="Listing steps" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-0.5">
//             {STEPS.map((step) => {
//               const Icon = step.icon;
//               const isActive = currentStep === step.id;
//               const isDone = currentStep > step.id;
//               return (
//                 <button
//                   key={step.id}
//                   type="button"
//                   onClick={() => setCurrentStep(step.id)}
//                   className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl border text-left transition ${
//                     isActive
//                       ? 'bg-[#731A15] text-white border-[#731A15] shadow-sm'
//                       : isDone
//                       ? 'bg-[#FBF8F3] text-[#3A3D3E] border-[#DFC99B] hover:border-[#9B7B34]'
//                       : 'bg-[#FAF7F2] text-[#4A4D4E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                   }`}
//                 >
//                   <div
//                     className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
//                       isActive
//                         ? 'bg-white/20 text-white'
//                         : isDone
//                         ? 'bg-white text-[#9B7B34] border border-[#DFC99B]'
//                         : 'bg-white text-[#4A4D4E] border border-[#E8DFD1]'
//                     }`}
//                   >
//                     {isDone ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <div className="text-xs font-bold leading-snug line-clamp-2">
//                       {step.id}. {step.title}
//                     </div>
//                   </div>
//                 </button>
//               );
//             })}
//           </nav>
//         </section>
//       </div>

//       {/* MAIN PAGE ALIGNED IN EXACT WIDTH OF UPPER DASHBOARD */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
//           {/* LEFT SIDE OF MAIN PAGE: CONSTANT HEIGHT CARD (DOES NOT EXPAND WITH MAIN FORM) */}
//           <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-gradient-to-b from-[#FFFDF9] to-[#FBF7F0] rounded-3xl border border-[#E8DFD1] shadow-sm p-5 space-y-4">
//             <div className="rounded-2xl bg-gradient-to-br from-[#3A0C09] via-[#731A15] to-[#9B7B34] p-4 text-white shadow-sm border border-[#E5C16C]/30">
//               <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F6DC96] block">
//                 ZEROBRIKS
//               </span>
//               <h2 className="text-lg font-extrabold tracking-tight text-white mt-0.5">
//                 List on ZEROBRIKS
//               </h2>
//               <p className="text-xs text-[#F7E8C8] mt-1 leading-snug">
//                 Your digital agent. Zero brokerage.
//               </p>
//             </div>

//             <ul className="space-y-2">
//               {LIST_ON_ZEROBRIKS_BENEFITS.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <li
//                     key={item.title}
//                     className="flex items-start gap-2.5 p-2 rounded-xl bg-white/85 border border-[#EFE7D8]"
//                   >
//                     <div className="w-7 h-7 rounded-lg bg-[#FBF8F3] border border-[#DFC99B] flex items-center justify-center text-[#731A15] shrink-0 mt-0.5">
//                       <Icon className="w-3.5 h-3.5 text-[#9B7B34]" />
//                     </div>
//                     <div className="min-w-0">
//                       <div className="text-xs font-bold text-[#3A3D3E] leading-tight">
//                         {item.title}
//                       </div>
//                       <div className="text-[11px] text-[#6B6E70] leading-tight mt-0.5">
//                         {item.description}
//                       </div>
//                     </div>
//                   </li>
//                 );
//               })}
//             </ul>

//             <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E8DFD1] text-center">
//               {ZEROBRIKS_STATS.map((stat) => (
//                 <div
//                   key={stat.label}
//                   className="bg-white rounded-xl border border-[#DFC99B]/80 py-2 px-1.5"
//                 >
//                   <div className="text-sm font-extrabold text-[#731A15] leading-none">
//                     {stat.value}
//                   </div>
//                   <div className="text-[10px] font-semibold text-[#4A4D4E] mt-1 leading-tight">
//                     {stat.label}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </aside>

//           {/* RIGHT SIDE OF MAIN PAGE: STEP FORM CARD */}
//           <div className="lg:col-span-8">
//             <div className="bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-6 sm:p-8">
//               {/* STEP HEADER */}
//               <div className="border-b border-[#E8DFD1] pb-5 mb-6 flex flex-wrap items-center justify-between gap-4">
//                 <div className="max-w-2xl">
//                   <span className="text-xs font-bold uppercase tracking-wider text-[#9B7B34]">
//                     Step {currentStep} of 5
//                   </span>
//                   <h2 className="text-xl sm:text-2xl font-bold text-[#731A15] mt-0.5">
//                     {STEPS[currentStep - 1].title}
//                   </h2>
//                   <p className="text-sm text-[#4A4D4E] mt-1">{STEPS[currentStep - 1].subtitle}</p>
//                 </div>
//                 <div className="text-right hidden sm:block">
//                   <span className="text-xs text-[#6B6E70] block">Listing Mode</span>
//                   <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FBF8F3] text-[#731A15] border border-[#DFC99B]">
//                     {formData.listingType} • {formData.propertySubType}
//                   </span>
//                 </div>
//               </div>

//               {/* =====================================================================
//                   STEP 1: BASIC INFORMATION
//               ====================================================================== */}
//               {currentStep === 1 && (
//                 <div className="space-y-7">
//                   {/* Listing Type Radio Pills */}
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-2.5">
//                       Listing Type *
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                       {['For Sale', 'For Rent / Lease', 'PG or Co-living'].map((type) => (
//                         <button
//                           key={type}
//                           type="button"
//                           onClick={() => updateField('listingType', type)}
//                           className={`py-3 px-4 rounded-xl border text-sm font-semibold transition flex items-center justify-center gap-2 ${
//                             formData.listingType === type
//                               ? 'bg-[#731A15] text-white border-[#731A15] shadow-sm'
//                               : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                           }`}
//                         >
//                           {formData.listingType === type && <Check className="w-4 h-4" />}
//                           <span>{type}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Property Category & Dynamic Sub-Type */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                         Property Category *
//                       </label>
//                       <select
//                         value={formData.propertyCategory}
//                         onChange={(e) => {
//                           const newCat = e.target.value;
//                           updateField('propertyCategory', newCat);
//                           updateField('propertySubType', SUB_TYPES_BY_CATEGORY[newCat][0]);
//                         }}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                       >
//                         {Object.keys(SUB_TYPES_BY_CATEGORY).map((cat) => (
//                           <option key={cat} value={cat}>
//                             {cat}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                         Property Sub-Type *
//                       </label>
//                       <select
//                         value={formData.propertySubType}
//                         onChange={(e) => updateField('propertySubType', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                       >
//                         {(SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || []).map((sub) => (
//                           <option key={sub} value={sub}>
//                             {sub}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   {/* Project & Locality */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E8DFD1]">
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                         Project / Society / Building Name *
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Blue Ridge Township"
//                         value={formData.projectName}
//                         onChange={(e) => updateField('projectName', e.target.value)}
//                         className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                           stepErrors.projectName ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                         }`}
//                       />
//                       {stepErrors.projectName && (
//                         <p className="text-xs text-rose-600 mt-1">{stepErrors.projectName}</p>
//                       )}
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                         Locality / Sector *
//                       </label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Baner / Hinjawadi"
//                         value={formData.locality}
//                         onChange={(e) => updateField('locality', e.target.value)}
//                         className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                           stepErrors.locality ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                         }`}
//                       />
//                       {stepErrors.locality && (
//                         <p className="text-xs text-rose-600 mt-1">{stepErrors.locality}</p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Property Address (Mandatory for Villa / Bungalow) */}
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">
//                       Property Address {isVillaOrBungalow && <span className="text-rose-600">*</span>}
//                     </label>
//                     <input
//                       type="text"
//                       placeholder={
//                         isVillaOrBungalow
//                           ? 'Villa / Bungalow No, Street Name, Area'
//                           : 'Flat / Plot No, Street Name, Area'
//                       }
//                       value={formData.propertyAddress}
//                       onChange={(e) => updateField('propertyAddress', e.target.value)}
//                       className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
//                         stepErrors.propertyAddress ? 'border-rose-400 bg-rose-50/40' : 'border-[#DDD2C0]'
//                       }`}
//                     />
//                     {stepErrors.propertyAddress && (
//                       <p className="text-xs text-rose-600 mt-1">{stepErrors.propertyAddress}</p>
//                     )}
//                   </div>

//                   {/* City, Near Landmark, PIN Code */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">City</label>
//                       <input
//                         type="text"
//                         value={formData.city}
//                         onChange={(e) => updateField('city', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">Near Landmark</label>
//                       <input
//                         type="text"
//                         placeholder="e.g. Near Metro Station"
//                         value={formData.nearLandmark}
//                         onChange={(e) => updateField('nearLandmark', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold text-[#3A3D3E] mb-1.5">PIN Code</label>
//                       <input
//                         type="text"
//                         maxLength={6}
//                         placeholder="411045"
//                         value={formData.pinCode}
//                         onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                       />
//                     </div>
//                   </div>

//                   {/* Floor & Tower Details */}
//                   <div className="pt-3 border-t border-[#E8DFD1]">
//                     <h3 className="text-sm font-bold text-[#731A15] mb-3">Floor & Building Details</h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">Property Floor</label>
//                         <input
//                           type="text"
//                           placeholder="e.g. 7 (or Ground)"
//                           value={formData.floorNumber}
//                           onChange={(e) => updateField('floorNumber', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Total Floors in Building
//                         </label>
//                         <input
//                           type="number"
//                           placeholder="e.g. 14"
//                           value={formData.totalFloors}
//                           onChange={(e) => updateField('totalFloors', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Wing / Tower Name
//                         </label>
//                         <input
//                           type="text"
//                           placeholder="e.g. Tower B / Wing A"
//                           value={formData.wingName}
//                           onChange={(e) => updateField('wingName', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 2: PROPERTY CONFIGURATION & SPECIFICATIONS
//               ====================================================================== */}
//               {currentStep === 2 && (
//                 <div className="space-y-7">
//                   {/* Configuration */}
//                   <div>
//                     <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">Property Configuration</label>
//                     <div className="flex flex-wrap gap-2.5">
//                       {['1 RK', '1 BHK', '2 BHK', '3 BHK', '4+ BHK', 'Custom'].map((cfg) => (
//                         <button
//                           key={cfg}
//                           type="button"
//                           onClick={() => updateField('configuration', cfg)}
//                           className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
//                             formData.configuration === cfg
//                               ? 'bg-[#731A15] text-white border-[#731A15]'
//                               : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                           }`}
//                         >
//                           {cfg}
//                         </button>
//                       ))}
//                     </div>
//                     {formData.configuration === 'Custom' && (
//                       <div className="mt-3 space-y-1.5">
//                         <input
//                           type="text"
//                           inputMode="decimal"
//                           placeholder="e.g. 2.5 BHK, 1.5, or 4.5 BHK Duplex"
//                           value={formData.customConfig}
//                           onChange={(e) => {
//                             const sanitized = e.target.value.replace(/[^0-9a-zA-Z.\s/-]/g, '');
//                             updateField('customConfig', sanitized);
//                           }}
//                           className="w-full sm:w-80 rounded-xl border border-[#DDD2C0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                         />
//                         <p className="text-xs text-[#6B6E70]">
//                           Decimal configurations supported (e.g., <span className="font-semibold">2.5 BHK</span> or <span className="font-semibold">1.5</span>).
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   {/* Area Metrics (Super Built-up Area auto-calculated as Built-up Area + 20%) */}
//                   <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-4">
//                     <div className="flex items-center justify-between">
//                       <span className="text-sm font-bold text-[#731A15]">Property Area Details *</span>
//                       <div className="inline-flex rounded-lg bg-[#EFE0C4] p-0.5 text-xs font-semibold">
//                         {['sq. ft.', 'sq. m.'].map((unit) => (
//                           <button
//                             key={unit}
//                             type="button"
//                             onClick={() => updateField('areaUnit', unit)}
//                             className={`px-3 py-1 rounded-md transition ${
//                               formData.areaUnit === unit ? 'bg-[#731A15] text-white shadow-sm' : 'text-[#3A3D3E]'
//                             }`}
//                           >
//                             {unit}
//                           </button>
//                         ))}
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Carpet Area ({formData.areaUnit}) *
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.carpetArea}
//                           onChange={(e) => updateField('carpetArea', e.target.value)}
//                           className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm ${
//                             stepErrors.carpetArea ? 'border-rose-400' : 'border-[#DDD2C0]'
//                           }`}
//                         />
//                         {stepErrors.carpetArea && (
//                           <p className="text-xs text-rose-600 mt-1">{stepErrors.carpetArea}</p>
//                         )}
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Built-up Area ({formData.areaUnit})
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.builtUpArea}
//                           onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                           Super Built-up ({formData.areaUnit}) <span className="text-[#9B7B34]">(+20% Auto)</span>
//                         </label>
//                         <input
//                           type="number"
//                           value={formData.superBuiltUpArea}
//                           onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   {/* Room Breakdown */}
//                   <div className="space-y-4">
//                     <label className="block text-sm font-bold text-[#731A15]">Room & Layout Details</label>
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                       {[
//                         { key: 'bedrooms', label: 'Bedrooms' },
//                         { key: 'bathrooms', label: 'Bathrooms' },
//                         { key: 'balconies', label: 'Balconies' },
//                       ].map((room) => (
//                         <div
//                           key={room.key}
//                           className="flex items-center justify-between p-3.5 rounded-xl border border-[#E8DFD1] bg-white"
//                         >
//                           <span className="text-sm font-semibold text-[#3A3D3E]">{room.label}</span>
//                           <div className="flex items-center gap-3">
//                             <button
//                               type="button"
//                               onClick={() => updateField(room.key, Math.max(0, formData[room.key] - 1))}
//                               className="w-8 h-8 rounded-lg bg-[#FAF7F2] hover:bg-[#EFE0C4] flex items-center justify-center text-[#3A3D3E]"
//                             >
//                               <Minus className="w-4 h-4" />
//                             </button>
//                             <span className="w-5 text-center font-bold text-sm">{formData[room.key]}</span>
//                             <button
//                               type="button"
//                               onClick={() => updateField(room.key, formData[room.key] + 1)}
//                               className="w-8 h-8 rounded-lg bg-[#FBF8F3] hover:bg-[#EFE0C4] text-[#731A15] flex items-center justify-center"
//                             >
//                               <Plus className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Additional Rooms (Non-selectable static tags) */}
//                     <div className="space-y-2 pt-1">
//                       <span className="block text-xs font-semibold text-[#4A4D4E]">Additional Rooms (Optional)</span>
//                       <div className="flex flex-wrap gap-3">
//                         {[
//                           { key: 'servantRoom', label: 'Servant Room' },
//                           { key: 'studyRoom', label: 'Study / Home Office Room' },
//                           { key: 'poojaRoom', label: 'Pooja Room' },
//                           { key: 'storeRoom', label: 'Store Room' },
//                         ].map((extra) => (
//                           <span
//                             key={extra.key}
//                             aria-disabled="true"
//                             className="px-4 py-2 rounded-xl text-xs font-semibold border bg-[#FAF7F2] border-[#E8DFD1] text-[#3A3D3E] select-none cursor-default inline-flex items-center"
//                           >
//                             {extra.label}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Furnishing Status + Dropdown */}
//                   <div className="space-y-3">
//                     <label className="block text-sm font-bold text-[#731A15]">Furnishing Status</label>
//                     <div className="grid grid-cols-3 gap-3">
//                       {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((status) => (
//                         <button
//                           key={status}
//                           type="button"
//                           onClick={() => updateField('furnishingStatus', status)}
//                           className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
//                             formData.furnishingStatus === status
//                               ? 'bg-[#731A15] text-white border-[#731A15]'
//                               : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#9B7B34]'
//                           }`}
//                         >
//                           {status}
//                         </button>
//                       ))}
//                     </div>

//                     {formData.furnishingStatus !== 'Unfurnished' && (
//                       <div className="bg-[#FBF8F3] border border-[#DFC99B] rounded-2xl p-4 mt-3 space-y-3">
//                         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//                           <label
//                             htmlFor="furnishing-dropdown"
//                             className="text-xs font-bold uppercase tracking-wider text-[#731A15]"
//                           >
//                             Included Furnishings & Appliances
//                           </label>
//                           <select
//                             id="furnishing-dropdown"
//                             value={formData.selectedFurnishingDropdown}
//                             onChange={(e) => handleAddFurnishingFromDropdown(e.target.value)}
//                             className="w-full sm:w-72 rounded-xl border border-[#9B7B34] bg-white px-3.5 py-2.5 text-sm font-medium text-[#3A3D3E] focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                           >
//                             <option value="" disabled>
//                               Select item to include...
//                             </option>
//                             {FURNISHING_ITEMS.map((item) => (
//                               <option key={item} value={item}>
//                                 {item} {formData.furnishingItems.includes(item) ? '(Included)' : ''}
//                               </option>
//                             ))}
//                           </select>
//                         </div>

//                         <div className="flex flex-wrap gap-2 pt-1">
//                           {formData.furnishingItems.map((item) => (
//                             <span
//                               key={item}
//                               className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DFC99B] text-xs font-semibold text-[#731A15]"
//                             >
//                               <span>{item}</span>
//                               <button
//                                 type="button"
//                                 onClick={() => toggleArrayItem('furnishingItems', item)}
//                                 className="text-[#9B7B34] hover:text-[#731A15]"
//                                 title={`Remove ${item}`}
//                               >
//                                 <X className="w-3 h-3" />
//                               </button>
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   {/* Age of Property, Main Entrance Facing & Available From */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E8DFD1]">
//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">Age of Property</label>
//                       <select
//                         value={formData.propertyAge}
//                         onChange={(e) => updateField('propertyAge', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {AGE_OF_PROPERTY_OPTIONS.map((age) => (
//                           <option key={age} value={age}>
//                             {age}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5 flex items-center gap-1">
//                         <Compass className="w-3.5 h-3.5 text-[#9B7B34]" /> Main Entrance Facing
//                       </label>
//                       <select
//                         value={formData.entranceFacing}
//                         onChange={(e) => updateField('entranceFacing', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       >
//                         {['North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West'].map(
//                           (dir) => (
//                             <option key={dir} value={dir}>
//                               {dir}
//                             </option>
//                           )
//                         )}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">Available From</label>
//                       <input
//                         type="date"
//                         value={formData.availableFrom}
//                         onChange={(e) => updateField('availableFrom', e.target.value)}
//                         className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                       />
//                     </div>
//                   </div>

//                   {/* Preferred Tenant Profile (Multi-Selection) */}
//                   <div className="pt-2 border-t border-[#E8DFD1]">
//                     <label className="block text-xs font-semibold text-[#4A4D4E] mb-2">
//                       Preferred Tenant Profile (Multi-Selection)
//                     </label>
//                     <div className="flex flex-wrap gap-2">
//                       {PREFERRED_TENANT_OPTIONS.map((tenant) => {
//                         const selected = formData.preferredTenants.includes(tenant);
//                         return (
//                           <button
//                             key={tenant}
//                             type="button"
//                             onClick={() => toggleArrayItem('preferredTenants', tenant)}
//                             className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition ${
//                               selected
//                                 ? 'bg-[#731A15] text-white border-[#731A15]'
//                                 : 'bg-white text-[#4A4D4E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             {selected && <Check className="w-3.5 h-3.5" />}
//                             <span>{tenant}</span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Overlooking / Balcony View */}
//                   <div>
//                     <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                       Overlooking / Balcony View
//                     </label>
//                     <div className="flex flex-wrap gap-1.5">
//                       {OVERLOOKING_OPTIONS.map((view) => {
//                         const selected = formData.overlooking.includes(view);
//                         return (
//                           <button
//                             key={view}
//                             type="button"
//                             onClick={() => toggleArrayItem('overlooking', view)}
//                             className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
//                               selected
//                                 ? 'bg-[#731A15] text-white border-[#731A15]'
//                                 : 'bg-white text-[#4A4D4E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             {view}
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Parking & EV */}
//                   <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] space-y-3">
//                     <span className="text-sm font-bold text-[#731A15] flex items-center gap-2">
//                       <Car className="w-4 h-4 text-[#9B7B34]" /> Parking & EV Infrastructure
//                     </span>
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                       <div>
//                         <label className="block text-xs text-[#4A4D4E] mb-1">Covered Car Slots</label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.coveredCarParking}
//                           onChange={(e) => updateField('coveredCarParking', Number(e.target.value))}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs text-[#4A4D4E] mb-1">Covered Bike Slots</label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.coveredBikeParking}
//                           onChange={(e) => updateField('coveredBikeParking', Number(e.target.value))}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs text-[#4A4D4E] mb-1">Open Parking Slots</label>
//                         <input
//                           type="number"
//                           min="0"
//                           value={formData.openParking}
//                           onChange={(e) => updateField('openParking', Number(e.target.value))}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3 py-2 text-sm"
//                         />
//                       </div>
//                     </div>

//                     <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={formData.evCharging}
//                         onChange={(e) => updateField('evCharging', e.target.checked)}
//                         className="w-4 h-4 rounded text-[#731A15]"
//                       />
//                       <span className="text-sm font-medium text-[#3A3D3E]">
//                         Dedicated EV Charging Point Available in Parking Slot
//                       </span>
//                     </label>
//                   </div>
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 3: PRICING & LOAN BUILDER
//               ====================================================================== */}
//               {currentStep === 3 && (
//                 <div className="space-y-7">
//                   {formData.listingType === 'For Sale' ? (
//                     <>
//                       <div className="bg-[#FBF8F3] border border-[#DFC99B] rounded-2xl p-5 space-y-4">
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
//                           <div>
//                             <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                               Expected Sale Price (₹) *
//                             </label>
//                             <input
//                               type="number"
//                               value={formData.expectedPrice}
//                               onChange={(e) => {
//                                 const val = e.target.value;
//                                 updateField('expectedPrice', val);
//                                 updateField('loanAmount', String(Math.round(Number(val || 0) * 0.7)));
//                               }}
//                               className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
//                                 stepErrors.expectedPrice ? 'border-rose-400' : 'border-[#DDD2C0]'
//                               }`}
//                             />
//                             <span className="text-xs font-semibold text-[#731A15] mt-1 block">
//                               Formatted: {formatCurrency(formData.expectedPrice)}
//                             </span>
//                             {stepErrors.expectedPrice && (
//                               <p className="text-xs text-rose-600 mt-1">{stepErrors.expectedPrice}</p>
//                             )}
//                           </div>

//                           <div className="bg-white p-4 rounded-xl border border-[#E8DFD1] flex items-center justify-between">
//                             <div>
//                               <span className="text-xs text-[#6B6E70] block">Auto-Calculated Rate</span>
//                               <span className="text-lg font-extrabold text-[#731A15]">
//                                 ₹{pricePerSqFt.toLocaleString('en-IN')}{' '}
//                                 <span className="text-xs font-normal text-[#4A4D4E]">/ sq. ft.</span>
//                               </span>
//                             </div>
//                             <label className="flex items-center gap-2 cursor-pointer">
//                               <input
//                                 type="checkbox"
//                                 checked={formData.priceNegotiable}
//                                 onChange={(e) => updateField('priceNegotiable', e.target.checked)}
//                                 className="w-4 h-4 rounded text-[#731A15]"
//                               />
//                               <span className="text-xs font-semibold text-[#3A3D3E]">Negotiable</span>
//                             </label>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                             Society Maintenance Charges (₹)
//                           </label>
//                           <div className="flex gap-2">
//                             <input
//                               type="number"
//                               value={formData.maintenanceAmount}
//                               onChange={(e) => updateField('maintenanceAmount', e.target.value)}
//                               className="flex-1 rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                             />
//                             <select
//                               value={formData.maintenanceFrequency}
//                               onChange={(e) => updateField('maintenanceFrequency', e.target.value)}
//                               className="rounded-xl border border-[#DDD2C0] bg-white px-3 py-2.5 text-sm"
//                             >
//                               <option value="Monthly">Monthly</option>
//                               <option value="Annual">Annual</option>
//                             </select>
//                           </div>
//                         </div>

//                         <div className="flex flex-col justify-center gap-2.5 pt-2">
//                           <label className="flex items-center gap-2 text-sm text-[#3A3D3E] cursor-pointer">
//                             <input
//                               type="checkbox"
//                               checked={formData.clubMembershipIncluded}
//                               onChange={(e) => updateField('clubMembershipIncluded', e.target.checked)}
//                               className="rounded text-[#731A15]"
//                             />
//                             <span>Club Membership Included in Price</span>
//                           </label>
//                           <label className="flex items-center gap-2 text-sm text-[#3A3D3E] cursor-pointer">
//                             <input
//                               type="checkbox"
//                               checked={formData.parkingChargesIncluded}
//                               onChange={(e) => updateField('parkingChargesIncluded', e.target.checked)}
//                               className="rounded text-[#731A15]"
//                             />
//                             <span>Covered Parking Included in Price</span>
//                           </label>
//                         </div>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                         <div>
//                           <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                             Expected Monthly Rent (₹) *
//                           </label>
//                           <input
//                             type="number"
//                             value={formData.monthlyRent}
//                             onChange={(e) => {
//                               const rent = e.target.value;
//                               updateField('monthlyRent', rent);
//                               updateField(
//                                 'securityDepositAmount',
//                                 String(Number(rent || 0) * formData.securityDepositMonths)
//                               );
//                             }}
//                             className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
//                               stepErrors.monthlyRent ? 'border-rose-400' : 'border-[#DDD2C0]'
//                             }`}
//                           />
//                           {stepErrors.monthlyRent && (
//                             <p className="text-xs text-rose-600 mt-1">{stepErrors.monthlyRent}</p>
//                           )}
//                         </div>

//                         <div>
//                           <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5">
//                             Maintenance Charges
//                           </label>
//                           <div className="flex gap-2">
//                             <select
//                               value={formData.rentMaintenanceType}
//                               onChange={(e) => updateField('rentMaintenanceType', e.target.value)}
//                               className="rounded-xl border border-[#DDD2C0] bg-white px-3 py-3 text-sm font-medium"
//                             >
//                               <option value="Included">Included in Rent</option>
//                               <option value="Extra">Extra Monthly</option>
//                             </select>
//                             {formData.rentMaintenanceType === 'Extra' && (
//                               <input
//                                 type="number"
//                                 placeholder="₹ / month"
//                                 value={formData.rentMaintenanceAmount}
//                                 onChange={(e) => updateField('rentMaintenanceAmount', e.target.value)}
//                                 className="flex-1 rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-3 text-sm"
//                               />
//                             )}
//                           </div>
//                         </div>
//                       </div>

//                       <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Security Deposit (Months of Rent)
//                           </label>
//                           <div className="flex gap-2">
//                             {[1, 2, 3, 6, 10].map((m) => (
//                               <button
//                                 key={m}
//                                 type="button"
//                                 onClick={() => {
//                                   updateField('securityDepositMonths', m);
//                                   updateField('securityDepositAmount', String(Number(formData.monthlyRent || 0) * m));
//                                 }}
//                                 className={`flex-1 py-2 rounded-lg text-xs font-bold border ${
//                                   formData.securityDepositMonths === m
//                                     ? 'bg-[#731A15] text-white border-[#731A15]'
//                                     : 'bg-white text-[#3A3D3E] border-[#E8DFD1]'
//                                 }`}
//                               >
//                                 {m}M
//                               </button>
//                             ))}
//                           </div>
//                         </div>

//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Total Security Deposit Amount (₹)
//                           </label>
//                           <input
//                             type="number"
//                             value={formData.securityDepositAmount}
//                             onChange={(e) => updateField('securityDepositAmount', e.target.value)}
//                             className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2 text-sm font-bold"
//                           />
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Lock-in Period (Months)
//                           </label>
//                           <input
//                             type="number"
//                             min="0"
//                             value={formData.lockInMonths}
//                             onChange={(e) => updateField('lockInMonths', e.target.value)}
//                             className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-xs font-semibold text-[#4A4D4E] mb-1">
//                             Notice Period (Months)
//                           </label>
//                           <input
//                             type="number"
//                             min="0"
//                             value={formData.noticePeriodMonths}
//                             onChange={(e) => updateField('noticePeriodMonths', e.target.value)}
//                             className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                           />
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                           Preferred Tenant Profile (Multi-Selection)
//                         </label>
//                         <div className="flex flex-wrap gap-2.5">
//                           {PREFERRED_TENANT_OPTIONS.map((tenant) => {
//                             const active = formData.preferredTenants.includes(tenant);
//                             return (
//                               <button
//                                 key={tenant}
//                                 type="button"
//                                 onClick={() => toggleArrayItem('preferredTenants', tenant)}
//                                 className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
//                                   active
//                                     ? 'bg-[#731A15] text-white border-[#731A15]'
//                                     : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                                 }`}
//                               >
//                                 {active && <Check className="w-3.5 h-3.5" />}
//                                 <span>{tenant}</span>
//                               </button>
//                             );
//                           })}
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 4: AMENITIES & INSIGHTS
//               ====================================================================== */}
//               {currentStep === 4 && (
//                 <div className="space-y-8">
//                   {/* Utilities & Power Backup (Dark Brown #3E2723 selected color) */}
//                   <div className="space-y-4">
//                     <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34]">
//                       Utilities & Power Backup
//                     </h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                       <div>
//                         <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                           Power Backup
//                         </label>
//                         <div className="grid grid-cols-3 gap-2">
//                           {['None', 'Partial', '100% Full'].map((pb) => (
//                             <button
//                               key={pb}
//                               type="button"
//                               onClick={() => updateField('powerBackup', pb)}
//                               style={
//                                 formData.powerBackup === pb
//                                   ? { backgroundColor: '#3E2723', borderColor: '#3E2723', color: '#FFFFFF' }
//                                   : undefined
//                               }
//                               className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
//                                 formData.powerBackup === pb
//                                   ? 'bg-[#3E2723] text-white border-[#3E2723] shadow-sm'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#3E2723]'
//                               }`}
//                             >
//                               {pb}
//                             </button>
//                           ))}
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-[#3A3D3E] mb-2">
//                           Water Supply Availability
//                         </label>
//                         <div className="grid grid-cols-2 gap-2">
//                           {WATER_SUPPLY_OPTIONS.map((ws) => (
//                             <button
//                               key={ws}
//                               type="button"
//                               onClick={() => updateField('waterSupply', ws)}
//                               style={
//                                 formData.waterSupply === ws
//                                   ? { backgroundColor: '#3E2723', borderColor: '#3E2723', color: '#FFFFFF' }
//                                   : undefined
//                               }
//                               className={`py-2.5 px-2.5 rounded-xl text-xs font-semibold border transition ${
//                                 formData.waterSupply === ws
//                                   ? 'bg-[#3E2723] text-white border-[#3E2723] shadow-sm'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:border-[#3E2723]'
//                               }`}
//                             >
//                               {ws}
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     </div>

//                     <label className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={formData.pipedGas}
//                         onChange={(e) => updateField('pipedGas', e.target.checked)}
//                         className="w-4 h-4 rounded text-[#731A15]"
//                       />
//                       <span className="text-sm font-semibold text-[#3A3D3E]">
//                         Piped Gas Connection Installed
//                       </span>
//                     </label>
//                   </div>

//                   {/* Security & Access */}
//                   <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
//                     <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34] flex items-center gap-1.5">
//                       <Shield className="w-4 h-4 text-[#731A15]" /> Security & Access Control
//                     </h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//                       {SECURITY_OPTIONS.map((sec) => {
//                         const checked = formData.securityFeatures.includes(sec);
//                         return (
//                           <button
//                             key={sec}
//                             type="button"
//                             onClick={() => toggleArrayItem('securityFeatures', sec)}
//                             className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
//                               checked
//                                 ? 'bg-[#FBF8F3] border-[#9B7B34] text-[#731A15]'
//                                 : 'bg-white border-[#E8DFD1] text-[#4A4D4E] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             <CheckCircle2
//                               className={`w-4 h-4 shrink-0 ${checked ? 'text-[#9B7B34]' : 'text-[#D6CFC2]'}`}
//                             />
//                             <span>{sec}</span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Lifestyle & Society Amenities */}
//                   <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
//                     <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7B34]">
//                       Lifestyle & Society Amenities
//                     </h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//                       {LIFESTYLE_OPTIONS.map((item) => {
//                         const checked = formData.lifestyleFeatures.includes(item);
//                         return (
//                           <button
//                             key={item}
//                             type="button"
//                             onClick={() => toggleArrayItem('lifestyleFeatures', item)}
//                             className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
//                               checked
//                                 ? 'bg-[#FBF8F3] border-[#9B7B34] text-[#731A15]'
//                                 : 'bg-white border-[#E8DFD1] text-[#4A4D4E] hover:bg-[#FAF7F2]'
//                             }`}
//                           >
//                             <CheckCircle2
//                               className={`w-4 h-4 shrink-0 ${checked ? 'text-[#9B7B34]' : 'text-[#D6CFC2]'}`}
//                             />
//                             <span>{item}</span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Ventilation, Noise & Multi-Selection Pet Accommodation */}
//                   <div className="space-y-4 pt-4 border-t border-[#E8DFD1]">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5">
//                           Cross-Ventilation Rating
//                         </label>
//                         <select
//                           value={formData.crossVentilation}
//                           onChange={(e) => updateField('crossVentilation', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         >
//                           {['High', 'Moderate', 'Low'].map((v) => (
//                             <option key={v} value={v}>
//                               {v}
//                             </option>
//                           ))}
//                         </select>
//                       </div>

//                       <div>
//                         <label className="block text-xs font-semibold text-[#4A4D4E] mb-1.5 flex items-center gap-1">
//                           <Volume2 className="w-3.5 h-3.5 text-[#9B7B34]" /> Ambient Noise Level
//                         </label>
//                         <select
//                           value={formData.ambientNoise}
//                           onChange={(e) => updateField('ambientNoise', e.target.value)}
//                           className="w-full rounded-xl border border-[#DDD2C0] bg-white px-3.5 py-2.5 text-sm"
//                         >
//                           {['Quiet Residential', 'Moderate Traffic', 'Lively Main Road'].map((n) => (
//                             <option key={n} value={n}>
//                               {n}
//                             </option>
//                           ))}
//                         </select>
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold text-[#4A4D4E] mb-2 flex items-center gap-1">
//                         <PawPrint className="w-3.5 h-3.5 text-[#9B7B34]" /> Pet Accommodation / Pet-Friendly Policy (Multi-Selection)
//                       </label>
//                       <div className="flex flex-wrap gap-2">
//                         {PET_ACCOMMODATION_OPTIONS.map((petOption) => {
//                           const selected = Array.isArray(formData.petPolicy)
//                             ? formData.petPolicy.includes(petOption)
//                             : formData.petPolicy === petOption;
//                           return (
//                             <button
//                               key={petOption}
//                               type="button"
//                               onClick={() => toggleArrayItem('petPolicy', petOption)}
//                               className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
//                                 selected
//                                   ? 'bg-[#731A15] text-white border-[#731A15]'
//                                   : 'bg-white text-[#3A3D3E] border-[#E8DFD1] hover:bg-[#FAF7F2]'
//                               }`}
//                             >
//                               {selected && <Check className="w-3.5 h-3.5" />}
//                               <span>{petOption}</span>
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Neighborhood Micro-Insights */}
//                   <div className="space-y-4 pt-4 border-t border-[#E8DFD1]">
//                     <h3 className="text-base font-bold text-[#731A15] flex items-center gap-2">
//                       <Heart className="w-4 h-4 text-[#9B7B34]" />
//                       Neighborhood Micro-Insights
//                     </h3>

//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                       {[
//                         { key: 'walkMetroMins', label: 'Near Metro / Transit', icon: Train },
//                         { key: 'walkGroceryMins', label: 'Near Grocery Store', icon: ShoppingBag },
//                         { key: 'walkParkMins', label: 'Near Public Park', icon: Trees },
//                         { key: 'walkHospitalMins', label: 'Near Hospital', icon: Stethoscope },
//                         { key: 'walkSchoolMins', label: 'Near School', icon: School },
//                         { key: 'walkBankMins', label: 'Near Bank', icon: Landmark },
//                       ].map((item) => {
//                         const Icon = item.icon;
//                         return (
//                           <div key={item.key} className="p-3 rounded-xl border border-[#E8DFD1] bg-white">
//                             <span className="text-xs font-semibold text-[#3A3D3E] flex items-center gap-1.5 mb-1.5">
//                               <Icon className="w-3.5 h-3.5 text-[#9B7B34]" /> {item.label}
//                             </span>
//                             <div className="flex items-center gap-1.5">
//                               <input
//                                 type="number"
//                                 min="1"
//                                 value={formData[item.key]}
//                                 onChange={(e) => updateField(item.key, e.target.value)}
//                                 className="w-16 rounded-lg border border-[#DDD2C0] px-2.5 py-1 text-sm font-bold"
//                               />
//                               <span className="text-xs text-[#4A4D4E]">mins</span>
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     <div>
//                       <label className="block text-xs font-bold text-[#3A3D3E] mb-1.5">
//                         Property Highlight Note
//                       </label>
//                       <textarea
//                         rows={3}
//                         placeholder="Share daily-life highlights about this property and neighborhood..."
//                         value={formData.ownerPersonalNote}
//                         onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
//                         className="w-full rounded-2xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#9B7B34]"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* =====================================================================
//                   STEP 5: MEDIA & PUBLISH
//               ====================================================================== */}
//               {currentStep === 5 && (
//                 <div className="space-y-8">
//                   <div className="space-y-4">
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                       <div>
//                         <h3 className="text-base font-bold text-[#731A15]">Categorized Property Photos</h3>
//                         <p className="text-xs text-[#4A4D4E]">
//                           Clear photos across rooms and views help buyers and tenants decide faster.
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={handleLoadSamplePhotos}
//                         className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FBF8F3] text-[#731A15] hover:bg-[#EFE0C4] text-xs font-semibold border border-[#DFC99B] transition"
//                       >
//                         <Sparkles className="w-3.5 h-3.5 text-[#9B7B34]" /> Auto-Fill Sample Photos
//                       </button>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                       {PHOTO_CATEGORIES.map((cat) => {
//                         const uploaded = formData.photos[cat.key];
//                         return (
//                           <div
//                             key={cat.key}
//                             className="group relative rounded-2xl border-2 border-dashed border-[#DFC99B] hover:border-[#731A15] bg-[#FAF7F2] overflow-hidden transition"
//                           >
//                             {uploaded ? (
//                               <div className="relative h-40">
//                                 <img
//                                   src={uploaded.url}
//                                   alt={cat.label}
//                                   className="w-full h-full object-cover"
//                                 />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-between p-3">
//                                   <div className="flex justify-between items-center">
//                                     <span className="px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs font-semibold">
//                                       {cat.label}
//                                     </span>
//                                     <button
//                                       type="button"
//                                       onClick={() => {
//                                         const copy = { ...formData.photos };
//                                         delete copy[cat.key];
//                                         updateField('photos', copy);
//                                       }}
//                                       className="p-1.5 rounded-lg bg-[#731A15] text-white hover:bg-[#57120E]"
//                                       title="Remove photo"
//                                     >
//                                       <X className="w-3.5 h-3.5" />
//                                     </button>
//                                   </div>
//                                   <span className="text-[11px] text-[#F6DC96] font-medium truncate">
//                                     ✓ {uploaded.name}
//                                   </span>
//                                 </div>
//                               </div>
//                             ) : (
//                               <label className="h-40 flex flex-col items-center justify-center p-4 text-center cursor-pointer">
//                                 <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-[#E8DFD1] flex items-center justify-center text-[#731A15] mb-2 group-hover:scale-105 transition">
//                                   <Upload className="w-5 h-5" />
//                                 </div>
//                                 <span className="text-xs font-bold text-[#3A3D3E]">{cat.label}</span>
//                                 <span className="text-[11px] text-[#6B6E70] mt-0.5">Click to upload JPG/PNG</span>
//                                 <input
//                                   type="file"
//                                   accept="image/*"
//                                   onChange={(e) => handlePhotoUpload(cat.key, e.target.files?.[0])}
//                                   className="hidden"
//                                 />
//                               </label>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   <div className="pt-4 border-t border-[#E8DFD1]">
//                     <label className="block text-sm font-bold text-[#3A3D3E] mb-1.5 flex items-center gap-2">
//                       <Video className="w-4 h-4 text-[#9B7B34]" />
//                       Video Walkthrough / 360° Virtual Tour Link (Optional)
//                     </label>
//                     <input
//                       type="url"
//                       placeholder="https://youtube.com/watch?v=... or virtual tour link"
//                       value={formData.videoTourUrl}
//                       onChange={(e) => updateField('videoTourUrl', e.target.value)}
//                       className="w-full rounded-xl border border-[#DDD2C0] bg-white px-4 py-3 text-sm"
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* WIZARD FOOTER NAVIGATION (5 STEPS) */}
//               <div className="mt-8 pt-6 border-t border-[#E8DFD1] flex items-center justify-between gap-4">
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentStep === 1}
//                   className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DDD2C0] text-[#3A3D3E] font-semibold text-sm hover:bg-[#FAF7F2] disabled:opacity-40 disabled:pointer-events-none transition"
//                 >
//                   <ChevronLeft className="w-4 h-4" />
//                   <span>Previous</span>
//                 </button>

//                 <div className="flex items-center gap-3">
//                   {currentStep < 5 ? (
//                     <button
//                       type="button"
//                       onClick={handleNext}
//                       className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#731A15] text-white font-semibold text-sm hover:bg-[#57120E] shadow-sm transition"
//                     >
//                       <span>Save & Continue</span>
//                       <ChevronRight className="w-4 h-4" />
//                     </button>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={handleFinalSubmit}
//                       className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#731A15] text-white font-bold text-sm hover:bg-[#57120E] shadow-md transition"
//                     >
//                       <CheckCircle2 className="w-4 h-4 text-[#F6DC96]" />
//                       <span>Publish Property Listing</span>
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* LIVE LISTING PREVIEW MODAL */}
//       {showPreview && (
//         <LivePreviewModal
//           formData={formData}
//           wfhScore={wfhScore}
//           pricePerSqFt={pricePerSqFt}
//           loanSummary={loanSummary}
//           onClose={() => setShowPreview(false)}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================================
// // LIVE LISTING PREVIEW MODAL COMPONENT
// // ============================================================================
// function LivePreviewModal({ formData, wfhScore, pricePerSqFt, loanSummary, onClose }) {
//   const firstPhoto =
//     Object.values(formData.photos)[0]?.url ||
//     'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';

//   const configLabel =
//     formData.configuration === 'Custom' ? formData.customConfig || 'Custom' : formData.configuration;

//   const petLabel = Array.isArray(formData.petPolicy)
//     ? formData.petPolicy.join(', ') || 'Not Specified'
//     : formData.petPolicy;

//   return (
//     <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
//       <div className="bg-[#FFFDF9] w-full max-w-4xl rounded-3xl shadow-2xl border border-[#E8DFD1] overflow-hidden my-8">
//         <div className="bg-[#4E100C] text-white px-6 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-2.5">
//             <Eye className="w-4 h-4 text-[#F6DC96]" />
//             <span className="text-sm font-bold">ZERO BRIKS — Live Listing Preview</span>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>

//         <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-8 space-y-6">
//           <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#FAF7F2]">
//             <img src={firstPhoto} alt="Property Cover" className="w-full h-full object-cover" />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

//             <div className="absolute top-4 left-4 flex flex-wrap gap-2">
//               <span className="px-3 py-1 rounded-full bg-[#731A15] text-white text-xs font-bold shadow">
//                 {formData.listingType}
//               </span>
//               <span className="px-3 py-1 rounded-full bg-black/75 text-[#F6DC96] border border-[#C6A14A]/40 text-xs font-bold shadow flex items-center gap-1">
//                 <Wifi className="w-3.5 h-3.5" /> Score: {wfhScore}/100
//               </span>
//             </div>

//             <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 text-white">
//               <div>
//                 <h2 className="text-xl sm:text-2xl font-extrabold text-white">
//                   {configLabel} {formData.propertySubType} in {formData.projectName || 'Your Society'}
//                 </h2>
//                 <p className="text-xs sm:text-sm text-[#F7E8C8] flex items-center gap-1 mt-1">
//                   <MapPin className="w-3.5 h-3.5 text-[#F6DC96]" />
//                   {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
//                   {formData.locality || 'Locality'}, {formData.city}
//                   {formData.nearLandmark ? ` • Near ${formData.nearLandmark}` : ''}
//                 </p>
//               </div>

//               <div className="bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2.5 rounded-2xl text-right">
//                 <span className="text-xl sm:text-2xl font-extrabold block leading-none">
//                   {formData.listingType === 'For Sale'
//                     ? formatCurrency(formData.expectedPrice)
//                     : `${formatCurrency(formData.monthlyRent)}/mo`}
//                 </span>
//                 <span className="text-[11px] text-[#F7E8C8] mt-1 block">
//                   {formData.listingType === 'For Sale'
//                     ? `₹${pricePerSqFt.toLocaleString('en-IN')}/sq.ft • Est. EMI ${formatCurrency(loanSummary.emi)}/mo`
//                     : `Deposit: ${formatCurrency(formData.securityDepositAmount)}`}
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Carpet / Super Area</span>
//               <span className="font-bold text-[#3A3D3E]">
//                 {formData.carpetArea} / {formData.superBuiltUpArea} {formData.areaUnit}
//               </span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Furnishing</span>
//               <span className="font-bold text-[#3A3D3E]">{formData.furnishingStatus}</span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Entrance Facing</span>
//               <span className="font-bold text-[#3A3D3E]">{formData.entranceFacing}</span>
//             </div>
//             <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
//               <span className="text-xs text-[#4A4D4E] block">Parking</span>
//               <span className="font-bold text-[#3A3D3E]">
//                 {formData.coveredCarParking} Car {formData.evCharging ? '(EV Ready)' : ''}
//               </span>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//             <div className="rounded-2xl border border-[#DFC99B] bg-[#FBF8F3] p-5 space-y-3">
//               <h4 className="text-sm font-bold text-[#731A15]">Utilities, Furnishings & Policies</h4>
//               <div className="flex flex-wrap gap-2 text-xs">
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   Power: {formData.powerBackup}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   Water: {formData.waterSupply}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   {formData.ambientNoise}
//                 </span>
//                 <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#3A3D3E]">
//                   Pets: {petLabel}
//                 </span>
//               </div>
//               {formData.preferredTenants.length > 0 && (
//                 <p className="text-xs text-[#4A4D4E]">
//                   <strong className="text-[#731A15]">Preferred Tenants:</strong> {formData.preferredTenants.join(', ')}
//                 </p>
//               )}
//               {formData.furnishingStatus !== 'Unfurnished' && formData.furnishingItems.length > 0 && (
//                 <p className="text-xs text-[#4A4D4E] pt-1">
//                   <strong className="text-[#731A15]">Furnishings:</strong> {formData.furnishingItems.join(', ')}
//                 </p>
//               )}
//             </div>

//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-5 space-y-3">
//               <h4 className="text-sm font-bold text-[#731A15]">Neighborhood & Highlights</h4>
//               <p className="text-xs text-[#3A3D3E] italic leading-relaxed">
//                 “{formData.ownerPersonalNote || 'Convenient neighborhood connectivity.'}”
//               </p>
//               <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-[#731A15] pt-1">
//                 <span>Metro: {formData.walkMetroMins} mins</span>
//                 <span>Grocery: {formData.walkGroceryMins} mins</span>
//                 <span>Park: {formData.walkParkMins} mins</span>
//                 <span>School: {formData.walkSchoolMins} mins</span>
//                 <span>Bank: {formData.walkBankMins} mins</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-end">
//             <button
//               onClick={onClose}
//               className="px-5 py-2.5 rounded-xl bg-[#731A15] hover:bg-[#57120E] text-white font-bold text-xs sm:text-sm transition"
//             >
//               Back to Form Editor
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }






import React, { useState, useMemo, useEffect } from 'react';
import {
  Building2, MapPin, LayoutGrid, IndianRupee, Sparkles, Camera,
  CheckCircle2, ChevronRight, ChevronLeft, Eye, Wifi,
  Volume2, PawPrint, Upload, Plus, Minus,
  Car, Compass, Trees, Shield,
  Heart, X, Download, Check, Train, ShoppingBag, Stethoscope,
  Video, RotateCcw, School, Landmark, TrendingUp, Zap
} from 'lucide-react';

// --- EXACT BRAND PALETTE FROM SPEC ---
// Primary Maroon: #760517 (R:118 G:5 B:23)
// Brand Gold:    #A57F38 (R:165 G:127 B:56)
// Charcoal Grey: #595957 (R:89 G:89 B:87)

// --- CONSTANTS & OPTIONS (5 STEPS) ---
const STEPS = [
  { id: 1, title: 'Property Details & Location', subtitle: 'Enter your property type, address and floor details', icon: MapPin },
  {
    id: 2,
    title: 'Property Configuration & Specifications',
    subtitle: 'Specify your property configuration, area, room details and furnishing status.',
    icon: LayoutGrid,
  },
  { id: 3, title: 'Pricing & Loan Builder', subtitle: 'Financials & EMI builder', icon: IndianRupee },
  {
    id: 4,
    title: 'Amenities & Insights',
    subtitle: 'Society & neighborhood • Amenities & Facilities — Select available property amenities, utilities, security features and neighborhood facilities.',
    icon: Sparkles,
  },
  { id: 5, title: 'Media & Publish', subtitle: 'Photos, video & go live', icon: Camera },
];

const LIST_ON_ZEROBRIKS_BENEFITS = [
  {
    title: 'Zero Brokerage',
    description: 'Direct deals, no middlemen',
    icon: Shield,
  },
  {
    title: 'Genuine Interest',
    description: 'Connect with verified buyers & tenants',
    icon: Heart,
  },
  {
    title: 'Verified Leads',
    description: 'Only genuine enquiries reach you',
    icon: CheckCircle2,
  },
  {
    title: 'Greater Visibility',
    description: 'High exposure across multiple cities',
    icon: TrendingUp,
  },
  {
    title: 'Track & Manage',
    description: 'Easily manage your listing and enquiries',
    icon: LayoutGrid,
  },
  {
    title: 'Quick & Easy Listing',
    description: 'List your property in just a few steps',
    icon: Zap,
  },
];

const ZEROBRIKS_STATS = [
  { value: '30K+', label: 'Active Users' },
  { value: '7K+', label: 'Properties Listed' },
  { value: '8+', label: 'Cities' },
];

const SUB_TYPES_BY_CATEGORY = {
  Residential: ['Flat / Apartment', 'Independent House', 'Villa', 'Builder Floor', 'Studio', 'Penthouse'],
  Commercial: ['Office Space', 'Retail Shop', 'Showroom', 'Co-working Space'],
  Industrial: ['Warehouse', 'Industrial Shed', 'Factory'],
  'Land / Plot': ['Residential Plot', 'Commercial Land', 'Agricultural Land'],
};

const AGE_OF_PROPERTY_OPTIONS = [
  'New Construction',
  'Less than 1 Year',
  '1–5 Years',
  '5–10 Years',
  '10–15 Years',
  '15–20 Years',
  'Above 20 Years',
];

const PREFERRED_TENANT_OPTIONS = [
  'Family Only',
  'Bachelor (Male)',
  'Bachelor (Female)',
  'Working Professionals',
  'Anyone / No Preference',
  'Company Lease / Corporate Guest House',
];

const PET_ACCOMMODATION_OPTIONS = [
  'Dogs & Cats Allowed',
  'Allowed',
  'Not Allowed',
  'Owner Approval Required',
];

const WATER_SUPPLY_OPTIONS = [
  'Municipal Water',
  'Borewell Water',
  '24×7 Water Supply',
  'Both Municipal & Borewell',
];

const FURNISHING_ITEMS = [
  'Modular Kitchen',
  'Wardrobes',
  'Air Conditioners (AC)',
  'Beds',
  'Sofa Set',
  'Dining Table',
  'Refrigerator',
  'Washing Machine',
  'Water Purifier (RO)',
  'Geysers',
];

const OVERLOOKING_OPTIONS = [
  'Main Road',
  'Park / Garden',
  'Swimming Pool',
  'Clubhouse',
  'City Skyline',
  'Internal Courtyard',
];

const SECURITY_OPTIONS = [
  'Gated Community',
  '24/7 Security Guard',
  'CCTV Surveillance',
  'Video Door Phone',
  'Biometric / Smart Lock',
  'Intercom Facility',
];

const LIFESTYLE_OPTIONS = [
  'Lift / Elevator',
  'Clubhouse',
  'Swimming Pool',
  'Gymnasium',
  'Children’s Play Area',
  'Rainwater Harvesting',
  'Waste Disposal',
  'Jogging Track',
  'Visitor Parking',
];

const PHOTO_CATEGORIES = [
  { key: 'livingRoom', label: 'Living Room', sample: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80' },
  { key: 'masterBedroom', label: 'Master Bedroom', sample: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80' },
  { key: 'kitchen', label: 'Kitchen', sample: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' },
  { key: 'bathrooms', label: 'Bathrooms', sample: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
  { key: 'balconyView', label: 'Balcony View', sample: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
  { key: 'exterior', label: 'Building Exterior', sample: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
  { key: 'floorPlan', label: 'Floor Plan', sample: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80' },
];

const INITIAL_DATA = {
  // Step 1: Basic Information
  listingType: 'For Sale',
  propertyCategory: 'Residential',
  propertySubType: 'Flat / Apartment',
  projectName: '',
  propertyAddress: '',
  nearLandmark: '',
  city: 'Pune',
  locality: '',
  pinCode: '',
  floorNumber: '7',
  totalFloors: '14',
  wingName: 'Tower B',

  // Step 2: Property Configuration & Specifications
  configuration: '3 BHK',
  customConfig: '',
  areaUnit: 'sq. ft.',
  carpetArea: '1250',
  builtUpArea: '1480',
  superBuiltUpArea: '1776', // 1480 + 20%
  bedrooms: 3,
  bathrooms: 3,
  balconies: 2,
  servantRoom: false,
  studyRoom: true,
  poojaRoom: true,
  storeRoom: false,
  furnishingStatus: 'Semi-Furnished',
  selectedFurnishingDropdown: 'Modular Kitchen',
  furnishingItems: ['Modular Kitchen', 'Wardrobes', 'Air Conditioners (AC)', 'Water Purifier (RO)', 'Geysers'],
  propertyAge: '1–5 Years',
  availableFrom: '2026-12-15',
  entranceFacing: 'East',
  preferredTenants: ['Family Only', 'Working Professionals'],
  overlooking: ['Park / Garden', 'Swimming Pool'],
  coveredCarParking: 2,
  coveredBikeParking: 1,
  openParking: 0,
  evCharging: true,

  // Step 3: Pricing & Loan Builder
  expectedPrice: '14500000',
  priceNegotiable: true,
  maintenanceAmount: '4500',
  maintenanceFrequency: 'Monthly',
  clubMembershipIncluded: true,
  parkingChargesIncluded: true,
  loanAmount: '10000000',
  loanInterestRate: '8.5',
  loanTenureYears: '20',

  // Rent / Lease / PG
  monthlyRent: '42000',
  rentMaintenanceType: 'Extra',
  rentMaintenanceAmount: '4500',
  securityDepositAmount: '126000',
  securityDepositMonths: 3,
  lockInMonths: '6',
  noticePeriodMonths: '2',

  // Step 4: Amenities & Insights
  powerBackup: '100% Full',
  waterSupply: 'Both Municipal & Borewell',
  pipedGas: true,
  securityFeatures: ['Gated Community', '24/7 Security Guard', 'CCTV Surveillance', 'Video Door Phone'],
  lifestyleFeatures: ['Lift / Elevator', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Children’s Play Area', 'Rainwater Harvesting'],
  crossVentilation: 'High',
  ambientNoise: 'Quiet Residential',
  petPolicy: ['Dogs & Cats Allowed'],
  walkMetroMins: '4',
  walkGroceryMins: '3',
  walkParkMins: '2',
  walkHospitalMins: '10',
  walkSchoolMins: '5',
  walkBankMins: '4',
  ownerPersonalNote: 'Waking up to birdsong overlooking the central podium garden while being 4 minutes from the Metro station makes this home extraordinarily peaceful yet super connected.',

  // Step 5: Media & Publish
  photos: {},
  videoTourUrl: '',
};

// --- HELPER FUNCTIONS ---
const formatCurrency = (val) => {
  const num = Number(val);
  if (!num || isNaN(num)) return '₹0';
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)} Lac`;
  return `₹${num.toLocaleString('en-IN')}`;
};

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSaved, setLastSaved] = useState('Just now');
  const [stepErrors, setStepErrors] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => {
      const now = new Date();
      setLastSaved(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 800);
    return () => clearTimeout(timer);
  }, [formData]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (stepErrors[field]) {
      setStepErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Auto-calculate Super Built-up Area as Built-up Area + 20%
  const handleBuiltUpAreaChange = (val) => {
    const numeric = Number(val);
    const calculatedSuper = val && !isNaN(numeric) && numeric > 0
      ? String(Math.round(numeric * 1.2))
      : '';
    setFormData((prev) => ({
      ...prev,
      builtUpArea: val,
      superBuiltUpArea: calculatedSuper,
    }));
  };

  const toggleArrayItem = (field, item) => {
    setFormData((prev) => {
      const list = Array.isArray(prev[field]) ? prev[field] : [];
      const exists = list.includes(item);
      return {
        ...prev,
        [field]: exists ? list.filter((i) => i !== item) : [...list, item],
      };
    });
  };

  const handleAddFurnishingFromDropdown = (item) => {
    if (!item) return;
    updateField('selectedFurnishingDropdown', item);
    if (!formData.furnishingItems.includes(item)) {
      updateField('furnishingItems', [...formData.furnishingItems, item]);
    }
  };

  // Calculate Property Readiness Score (0 - 100)
  const wfhScore = useMemo(() => {
    let score = 45;
    if (formData.studyRoom) score += 15;
    if (formData.powerBackup === '100% Full') score += 20;
    else if (formData.powerBackup === 'Partial') score += 10;
    if (formData.ambientNoise === 'Quiet Residential') score += 10;
    if (formData.crossVentilation === 'High') score += 10;
    return Math.min(100, score);
  }, [
    formData.studyRoom,
    formData.powerBackup,
    formData.ambientNoise,
    formData.crossVentilation,
  ]);

  // Calculate Price per sq. ft.
  const pricePerSqFt = useMemo(() => {
    const price = Number(formData.expectedPrice);
    const area = Number(formData.carpetArea) || Number(formData.builtUpArea);
    if (!price || !area) return 0;
    const areaInSqFt = formData.areaUnit === 'sq. m.' ? area * 10.7639 : area;
    return Math.round(price / areaInSqFt);
  }, [formData.expectedPrice, formData.carpetArea, formData.builtUpArea, formData.areaUnit]);

  // Loan Builder EMI Calculation
  const loanSummary = useMemo(() => {
    const principal = Math.max(0, Number(formData.loanAmount) || 0);
    const annualRate = Math.max(0, Number(formData.loanInterestRate) || 0);
    const years = Math.max(1, Number(formData.loanTenureYears) || 1);
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    if (!principal) {
      return { emi: 0, totalInterest: 0, totalPayable: 0 };
    }
    if (monthlyRate === 0) {
      const emi = Math.round(principal / months);
      return { emi, totalInterest: 0, totalPayable: principal };
    }

    const factor = Math.pow(1 + monthlyRate, months);
    const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
    const totalPayable = emi * months;
    const totalInterest = Math.max(0, totalPayable - principal);
    return { emi, totalInterest, totalPayable };
  }, [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]);

  // Overall completion percentage across 5 steps
  const completionPercent = useMemo(() => {
    let filled = 0;
    const checks = [
      formData.projectName,
      formData.locality,
      formData.carpetArea,
      formData.listingType === 'For Sale' ? formData.expectedPrice : formData.monthlyRent,
      formData.preferredTenants.length > 0,
      formData.ownerPersonalNote,
      Object.keys(formData.photos).length > 0,
    ];
    checks.forEach((c) => {
      if (c) filled++;
    });
    return Math.round((filled / checks.length) * 100);
  }, [formData]);

  const handlePhotoUpload = (categoryKey, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setFormData((prev) => ({
        ...prev,
        photos: {
          ...prev.photos,
          [categoryKey]: {
            url: ev.target.result,
            name: file.name,
          },
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSamplePhotos = () => {
    const sampleMap = {};
    PHOTO_CATEGORIES.forEach((cat) => {
      sampleMap[cat.key] = {
        url: cat.sample,
        name: `${cat.key}_sample.jpg`,
      };
    });
    updateField('photos', sampleMap);
  };

  const isVillaOrBungalow = ['Villa', 'Independent House'].includes(formData.propertySubType);

  // Step Validation for 5 Steps
  const validateStep = (step) => {
    const errors = {};
    if (step === 1) {
      if (!formData.projectName.trim()) errors.projectName = 'Project or building name is required';
      if (!formData.locality.trim()) errors.locality = 'Locality or sector is required';
      if (isVillaOrBungalow && !formData.propertyAddress.trim()) {
        errors.propertyAddress = 'Property address is required for Villa / Bungalow';
      }
    }
    if (step === 2) {
      if (!formData.carpetArea || Number(formData.carpetArea) <= 0) {
        errors.carpetArea = 'Please enter valid carpet area';
      }
    }
    if (step === 3) {
      if (formData.listingType === 'For Sale' && (!formData.expectedPrice || Number(formData.expectedPrice) <= 0)) {
        errors.expectedPrice = 'Expected sale price is required';
      }
      if (formData.listingType !== 'For Sale' && (!formData.monthlyRent || Number(formData.monthlyRent) <= 0)) {
        errors.monthlyRent = 'Monthly rent is required';
      }
    }
    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(5, prev + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const downloadJsonSchema = () => {
    const payload = {
      ...formData,
      computedMetrics: {
        readinessScore: wfhScore,
        pricePerSqFt: formData.listingType === 'For Sale' ? pricePerSqFt : null,
        estimatedMonthlyEmi: loanSummary.emi,
        submittedAt: new Date().toISOString(),
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zero-briks-listing-${formData.projectName.toLowerCase().replace(/\s+/g, '-') || 'draft'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // --- SUBMITTED CONFIRMATION VIEW ---
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#595957] py-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto bg-[#FFFDF9] rounded-3xl shadow-xl border border-[#E8DFD1] overflow-hidden">
          <div className="bg-[#760517] p-8 text-white text-center">
            <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#A57F38]">
              <CheckCircle2 className="w-10 h-10 text-[#A57F38]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">ZEROBRIKS Listing Published!</h1>
            <p className="text-white/90 mt-2 text-sm sm:text-base">
              Your property at <span className="font-semibold text-white">{formData.projectName || 'Your Residence'}</span> is now live.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
                <span className="text-xs text-[#595957] block">Listing Type</span>
                <span className="font-bold text-[#760517]">{formData.listingType}</span>
              </div>
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1]">
                <span className="text-xs text-[#595957] block">Configuration</span>
                <span className="font-bold text-[#595957]">
                  {formData.configuration === 'Custom' ? formData.customConfig : formData.configuration}
                </span>
              </div>
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#A57F38]">
                <span className="text-xs text-[#A57F38] block">Readiness Score</span>
                <span className="font-bold text-[#760517]">{wfhScore}/100</span>
              </div>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8DFD1] space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#595957]">Headline Quote:</span>
                <span className="font-semibold text-[#760517]">
                  {formData.listingType === 'For Sale'
                    ? `${formatCurrency(formData.expectedPrice)} (${formatCurrency(pricePerSqFt)}/sq.ft)`
                    : `${formatCurrency(formData.monthlyRent)} / month`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#595957]">Property Address:</span>
                <span className="font-medium text-[#595957]">
                  {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
                  {formData.locality}, {formData.city}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#595957]">Est. Loan EMI:</span>
                <span className="font-semibold text-[#A57F38]">{formatCurrency(loanSummary.emi)} / month</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#595957]">Photos Uploaded:</span>
                <span className="font-medium text-[#595957]">{Object.keys(formData.photos).length} / 7 categories</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <button
                onClick={() => setShowPreview(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#760517] text-white font-semibold hover:bg-[#595957] transition shadow-sm"
              >
                <Eye className="w-4 h-4" /> View Live Buyer Card
              </button>
              <button
                onClick={downloadJsonSchema}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#595957] text-white font-semibold hover:bg-[#760517] transition shadow-sm"
              >
                <Download className="w-4 h-4" /> Export Listing JSON
              </button>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setCurrentStep(1);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#A57F38] text-[#760517] font-semibold hover:bg-[#FAF7F2] transition"
              >
                <RotateCcw className="w-4 h-4" /> Edit Listing
              </button>
            </div>
          </div>
        </div>

        {showPreview && (
          <LivePreviewModal
            formData={formData}
            wfhScore={wfhScore}
            pricePerSqFt={pricePerSqFt}
            loanSummary={loanSummary}
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#595957] font-sans pb-16">
      {/* TOP HEADER BAR (KEPT FULL WIDTH AS-IS) */}
      <header className="sticky top-0 z-30 bg-[#FFFDF9] border-b border-[#E8DFD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#760517] flex items-center justify-center text-white shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-[#760517] text-base sm:text-lg tracking-tight block leading-none">
                ZERO <span className="text-[#A57F38]">BRIKS</span>
              </span>
              <span className="text-xs text-[#595957] hidden sm:inline">
                Your Digital Agent.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden md:flex items-center gap-1.5 text-xs text-[#595957] bg-[#FAF7F2] border border-[#E8DFD1] px-3 py-1.5 rounded-full">
              <Check className="w-3.5 h-3.5 text-[#A57F38]" />
              <span>Draft saved {lastSaved}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#FAF7F2] text-[#760517] hover:bg-[#E8DFD1] border border-[#A57F38] font-semibold text-xs sm:text-sm transition"
            >
              <Eye className="w-4 h-4" />
              <span>Live Listing Preview</span>
            </button>
          </div>
        </div>
      </header>

      {/* UPPER STEPPER DASHBOARD (KEPT WIDE AS-IS) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <section className="bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[#E8DFD1]">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FAF7F2] text-[#760517] border border-[#A57F38]">Listing Progress</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#595957]">
                {completionPercent}% Complete
              </span>
            </div>text-xs font-bold uppercase tracking-wider text-[#595957]

            <div className="flex items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#595957] text-white font-bold flex items-center gap-1.5 shadow-xs">
               
                <span>Property Score: {wfhScore}/100</span>
              </span>
            </div>
          </div>

          <div className="w-full h-1.5 bg-[#FAF7F2] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#760517] transition-all duration-500"
              style={{ width: `${completionPercent}%` }}
            />
          </div>

          <nav aria-label="Listing steps" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-0.5">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isDone = currentStep > step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setCurrentStep(step.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl border text-left transition ${
                    isActive
                      ? 'bg-[#760517] text-white border-[#760517] shadow-sm'
                      : isDone
                      ? 'bg-[#FAF7F2] text-[#595957] border-[#A57F38] hover:border-[#760517]'
                      : 'bg-[#FAF7F2] text-[#595957] border-[#E8DFD1] hover:border-[#A57F38]'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : isDone
                        ? 'bg-white text-[#A57F38] border border-[#A57F38]'
                        : 'bg-white text-[#595957] border border-[#E8DFD1]'
                    }`}
                  >
                    {isDone ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold leading-snug line-clamp-2">
                      {step.id}. {step.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </section>
      </div>

      {/* MAIN PAGE ALIGNED IN EXACT WIDTH OF UPPER DASHBOARD */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDE OF MAIN PAGE: CONSTANT HEIGHT CARD (DOES NOT EXPAND WITH MAIN FORM) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-5 space-y-4">
            <div className="rounded-2xl bg-[#760517] p-4 text-white shadow-sm border border-[#A57F38]">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#A57F38] block">
                ZEROBRIKS
              </span>
              <h2 className="text-lg font-extrabold tracking-tight text-white mt-0.5">
                List on ZEROBRIKS
              </h2>
              <p className="text-xs text-white/90 mt-1 leading-snug">
                Your digital agent. Zero brokerage.
              </p>
            </div>

            <ul className="space-y-2">
              {LIST_ON_ZEROBRIKS_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-2.5 p-2 rounded-xl bg-[#FAF7F2] border border-[#E8DFD1]"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white border border-[#A57F38] flex items-center justify-center text-[#760517] shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-[#A57F38]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#595957] leading-tight">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#595957] leading-tight mt-0.5">
                        {item.description}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E8DFD1] text-center">
              {ZEROBRIKS_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl border border-[#A57F38] py-2 px-1.5"
                >
                  <div className="text-sm font-extrabold text-[#760517] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-semibold text-[#595957] mt-1 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* RIGHT SIDE OF MAIN PAGE: STEP FORM CARD */}
          <div className="lg:col-span-8">
            <div className="bg-[#FFFDF9] rounded-3xl border border-[#E8DFD1] shadow-sm p-6 sm:p-8">
              {/* STEP HEADER */}
              <div className="border-b border-[#E8DFD1] pb-5 mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A57F38]">
                    Step {currentStep} of 5
                  </span>
                  <h2 className="text-xl sm:text-xl font-bold text-[#760517] mt-0.5 italic">
                    {STEPS[currentStep - 1].title}
                  </h2>
                  <p className="text-sm text-[#595957] mt-1">{STEPS[currentStep - 1].subtitle}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-[#595957] block">Listing Mode</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FAF7F2] text-[#760517] border border-[#A57F38]">
                    {formData.listingType} • {formData.propertySubType}
                  </span>
                </div>
              </div>

              {/* =====================================================================
                  STEP 1: BASIC INFORMATION
              ====================================================================== */}
              {currentStep === 1 && (
                <div className="space-y-7">
                  {/* Listing Type Radio Pills */}
                  <div>
                    <label className="block text-sm font-semibold text-[#595957] mb-2.5">
                      Listing Type *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {['For Sale', 'For Rent / Lease', 'PG or Co-living'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => updateField('listingType', type)}
                          className={`py-3 px-4 rounded-xl border text-sm font-semibold transition flex items-center justify-center gap-2 ${
                            formData.listingType === type
                              ? 'bg-[#760517] text-white border-[#760517] shadow-sm'
                              : 'bg-white text-[#595957] border-[#E8DFD1] hover:border-[#A57F38]'
                          }`}
                        >
                          {formData.listingType === type && <Check className="w-4 h-4" />}
                          <span>{type}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Property Category & Dynamic Sub-Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#595957] mb-2">
                        Property Category *
                      </label>
                      <select
                        value={formData.propertyCategory}
                        onChange={(e) => {
                          const newCat = e.target.value;
                          updateField('propertyCategory', newCat);
                          updateField('propertySubType', SUB_TYPES_BY_CATEGORY[newCat][0]);
                        }}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#A57F38]"
                      >
                        {Object.keys(SUB_TYPES_BY_CATEGORY).map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#595957] mb-2">
                        Property Sub-Type *
                      </label>
                      <select
                        value={formData.propertySubType}
                        onChange={(e) => updateField('propertySubType', e.target.value)}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#A57F38]"
                      >
                        {(SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || []).map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project & Locality */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E8DFD1]">
                    <div>
                      <label className="block text-sm font-semibold text-[#595957] mb-1.5">
                        Project / Society / Building Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Blue Ridge Township"
                        value={formData.projectName}
                        onChange={(e) => updateField('projectName', e.target.value)}
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
                          stepErrors.projectName ? 'border-[#760517] bg-[#FAF7F2]' : 'border-[#E8DFD1]'
                        }`}
                      />
                      {stepErrors.projectName && (
                        <p className="text-xs text-[#760517] mt-1">{stepErrors.projectName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#595957] mb-1.5">
                        Locality / Sector *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Baner / Hinjawadi"
                        value={formData.locality}
                        onChange={(e) => updateField('locality', e.target.value)}
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
                          stepErrors.locality ? 'border-[#760517] bg-[#FAF7F2]' : 'border-[#E8DFD1]'
                        }`}
                      />
                      {stepErrors.locality && (
                        <p className="text-xs text-[#760517] mt-1">{stepErrors.locality}</p>
                      )}
                    </div>
                  </div>

                  {/* Property Address (Mandatory for Villa / Bungalow) */}
                  <div>
                    <label className="block text-sm font-semibold text-[#595957] mb-1.5">
                      Property Address {isVillaOrBungalow && <span className="text-[#760517]">*</span>}
                    </label>
                    <input
                      type="text"
                      placeholder={
                        isVillaOrBungalow
                          ? 'Villa / Bungalow No, Street Name, Area'
                          : 'Flat / Plot No, Street Name, Area'
                      }
                      value={formData.propertyAddress}
                      onChange={(e) => updateField('propertyAddress', e.target.value)}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-sm ${
                        stepErrors.propertyAddress ? 'border-[#760517] bg-[#FAF7F2]' : 'border-[#E8DFD1]'
                      }`}
                    />
                    {stepErrors.propertyAddress && (
                      <p className="text-xs text-[#760517] mt-1">{stepErrors.propertyAddress}</p>
                    )}
                  </div>

                  {/* City, Near Landmark, PIN Code */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#595957] mb-1.5">City</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#595957] mb-1.5">Near Landmark</label>
                      <input
                        type="text"
                        placeholder="e.g. Near Metro Station"
                        value={formData.nearLandmark}
                        onChange={(e) => updateField('nearLandmark', e.target.value)}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#595957] mb-1.5">PIN Code</label>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="411045"
                        value={formData.pinCode}
                        onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  {/* Floor & Tower Details */}
                  <div className="pt-3 border-t border-[#E8DFD1]">
                    <h3 className="text-sm font-bold text-[#760517] mb-3">Floor & Building Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1">Property Floor</label>
                        <input
                          type="text"
                          placeholder="e.g. 7 (or Ground)"
                          value={formData.floorNumber}
                          onChange={(e) => updateField('floorNumber', e.target.value)}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1">
                          Total Floors in Building
                        </label>
                        <input
                          type="number"
                          placeholder="e.g. 14"
                          value={formData.totalFloors}
                          onChange={(e) => updateField('totalFloors', e.target.value)}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1">
                          Wing / Tower Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Tower B / Wing A"
                          value={formData.wingName}
                          onChange={(e) => updateField('wingName', e.target.value)}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 2: PROPERTY CONFIGURATION & SPECIFICATIONS
              ====================================================================== */}
              {currentStep === 2 && (
                <div className="space-y-7">
                  {/* Configuration */}
                  <div>
                    <label className="block text-sm font-semibold text-[#595957] mb-2">Property Configuration</label>
                    <div className="flex flex-wrap gap-2.5">
                      {['1 RK', '1 BHK', '2 BHK', '3 BHK', '4+ BHK', 'Custom'].map((cfg) => (
                        <button
                          key={cfg}
                          type="button"
                          onClick={() => updateField('configuration', cfg)}
                          className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
                            formData.configuration === cfg
                              ? 'bg-[#760517] text-white border-[#760517]'
                              : 'bg-white text-[#595957] border-[#E8DFD1] hover:border-[#A57F38]'
                          }`}
                        >
                          {cfg}
                        </button>
                      ))}
                    </div>
                    {formData.configuration === 'Custom' && (
                      <div className="mt-3 space-y-1.5">
                        <input
                          type="text"
                          inputMode="decimal"
                          placeholder="e.g. 2.5 BHK, 1.5, or 4.5 BHK Duplex"
                          value={formData.customConfig}
                          onChange={(e) => {
                            const sanitized = e.target.value.replace(/[^0-9a-zA-Z.\s/-]/g, '');
                            updateField('customConfig', sanitized);
                          }}
                          className="w-full sm:w-80 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#A57F38]"
                        />
                        <p className="text-xs text-[#595957]">
                          Decimal configurations supported (e.g., <span className="font-semibold">2.5 BHK</span> or <span className="font-semibold">1.5</span>).
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Area Metrics (Super Built-up Area auto-calculated as Built-up Area + 20%) */}
                  <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8DFD1] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#760517]">Property Area Details *</span>
                      <div className="inline-flex rounded-lg bg-[#FFFDF9] border border-[#E8DFD1] p-0.5 text-xs font-semibold">
                        {['sq. ft.', 'sq. m.'].map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => updateField('areaUnit', unit)}
                            className={`px-3 py-1 rounded-md transition ${
                              formData.areaUnit === unit ? 'bg-[#760517] text-white shadow-sm' : 'text-[#595957]'
                            }`}
                          >
                            {unit}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1">
                          Carpet Area ({formData.areaUnit}) *
                        </label>
                        <input
                          type="number"
                          value={formData.carpetArea}
                          onChange={(e) => updateField('carpetArea', e.target.value)}
                          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm ${
                            stepErrors.carpetArea ? 'border-[#760517]' : 'border-[#E8DFD1]'
                          }`}
                        />
                        {stepErrors.carpetArea && (
                          <p className="text-xs text-[#760517] mt-1">{stepErrors.carpetArea}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1">
                          Built-up Area ({formData.areaUnit})
                        </label>
                        <input
                          type="number"
                          value={formData.builtUpArea}
                          onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1">
                          Super Built-up ({formData.areaUnit}) <span className="text-[#A57F38]">(+20% Auto)</span>
                        </label>
                        <input
                          type="number"
                          value={formData.superBuiltUpArea}
                          onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Room Breakdown */}
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-[#760517]">Room & Layout Details</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { key: 'bedrooms', label: 'Bedrooms' },
                        { key: 'bathrooms', label: 'Bathrooms' },
                        { key: 'balconies', label: 'Balconies' },
                      ].map((room) => (
                        <div
                          key={room.key}
                          className="flex items-center justify-between p-3.5 rounded-xl border border-[#E8DFD1] bg-white"
                        >
                          <span className="text-sm font-semibold text-[#595957]">{room.label}</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => updateField(room.key, Math.max(0, formData[room.key] - 1))}
                              className="w-8 h-8 rounded-lg bg-[#FAF7F2] hover:bg-[#E8DFD1] flex items-center justify-center text-[#595957]"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-5 text-center font-bold text-sm">{formData[room.key]}</span>
                            <button
                              type="button"
                              onClick={() => updateField(room.key, formData[room.key] + 1)}
                              className="w-8 h-8 rounded-lg bg-[#FAF7F2] hover:bg-[#E8DFD1] text-[#760517] flex items-center justify-center"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Additional Rooms (Non-selectable static tags) */}
                    <div className="space-y-2 pt-1">
                      <span className="block text-xs font-semibold text-[#595957]">Additional Rooms (Optional)</span>
                      <div className="flex flex-wrap gap-3">
                        {[
                          { key: 'servantRoom', label: 'Servant Room' },
                          { key: 'studyRoom', label: 'Study / Home Office Room' },
                          { key: 'poojaRoom', label: 'Pooja Room' },
                          { key: 'storeRoom', label: 'Store Room' },
                        ].map((extra) => (
                          <span
                            key={extra.key}
                            aria-disabled="true"
                            className="px-4 py-2 rounded-xl text-xs font-semibold border bg-[#FAF7F2] border-[#E8DFD1] text-[#595957] select-none cursor-default inline-flex items-center"
                          >
                            {extra.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Furnishing Status + Dropdown */}
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-[#760517]">Furnishing Status</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => updateField('furnishingStatus', status)}
                          className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                            formData.furnishingStatus === status
                              ? 'bg-[#760517] text-white border-[#760517]'
                              : 'bg-white text-[#595957] border-[#E8DFD1] hover:border-[#A57F38]'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>

                    {formData.furnishingStatus !== 'Unfurnished' && (
                      <div className="bg-[#FAF7F2] border border-[#A57F38] rounded-2xl p-4 mt-3 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <label
                            htmlFor="furnishing-dropdown"
                            className="text-xs font-bold uppercase tracking-wider text-[#760517]"
                          >
                            Included Furnishings & Appliances
                          </label>
                          <select
                            id="furnishing-dropdown"
                            value={formData.selectedFurnishingDropdown}
                            onChange={(e) => handleAddFurnishingFromDropdown(e.target.value)}
                            className="w-full sm:w-72 rounded-xl border border-[#A57F38] bg-white px-3.5 py-2.5 text-sm font-medium text-[#595957] focus:outline-none focus:ring-2 focus:ring-[#A57F38]"
                          >
                            <option value="" disabled>
                              Select item to include...
                            </option>
                            {FURNISHING_ITEMS.map((item) => (
                              <option key={item} value={item}>
                                {item} {formData.furnishingItems.includes(item) ? '(Included)' : ''}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {formData.furnishingItems.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#A57F38] text-xs font-semibold text-[#760517]"
                            >
                              <span>{item}</span>
                              <button
                                type="button"
                                onClick={() => toggleArrayItem('furnishingItems', item)}
                                className="text-[#A57F38] hover:text-[#760517]"
                                title={`Remove ${item}`}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Age of Property, Main Entrance Facing & Available From */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E8DFD1]">
                    <div>
                      <label className="block text-xs font-semibold text-[#595957] mb-1.5">Age of Property</label>
                      <select
                        value={formData.propertyAge}
                        onChange={(e) => updateField('propertyAge', e.target.value)}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                      >
                        {AGE_OF_PROPERTY_OPTIONS.map((age) => (
                          <option key={age} value={age}>
                            {age}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#595957] mb-1.5 flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-[#A57F38]" /> Main Entrance Facing
                      </label>
                      <select
                        value={formData.entranceFacing}
                        onChange={(e) => updateField('entranceFacing', e.target.value)}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                      >
                        {['North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West'].map(
                          (dir) => (
                            <option key={dir} value={dir}>
                              {dir}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#595957] mb-1.5">Available From</label>
                      <input
                        type="date"
                        value={formData.availableFrom}
                        onChange={(e) => updateField('availableFrom', e.target.value)}
                        className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  {/* Preferred Tenant Profile (Multi-Selection) */}
                  <div className="pt-2 border-t border-[#E8DFD1]">
                    <label className="block text-xs font-semibold text-[#595957] mb-2">
                      Preferred Tenant Profile (Multi-Selection)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PREFERRED_TENANT_OPTIONS.map((tenant) => {
                        const selected = formData.preferredTenants.includes(tenant);
                        return (
                          <button
                            key={tenant}
                            type="button"
                            onClick={() => toggleArrayItem('preferredTenants', tenant)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition ${
                              selected
                                ? 'bg-[#760517] text-white border-[#760517]'
                                : 'bg-white text-[#595957] border-[#E8DFD1] hover:bg-[#FAF7F2]'
                            }`}
                          >
                            {selected && <Check className="w-3.5 h-3.5" />}
                            <span>{tenant}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Overlooking / Balcony View */}
                  

                  {/* Parking & EV */}
                  <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] space-y-3">
                    <span className="text-sm font-bold text-[#760517] flex items-center gap-2">
                      <Car className="w-4 h-4 text-[#A57F38]" /> Parking & EV Infrastructure
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs text-[#595957] mb-1">Covered Car Slots</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.coveredCarParking}
                          onChange={(e) => updateField('coveredCarParking', Number(e.target.value))}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#595957] mb-1">Covered Bike Slots</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.coveredBikeParking}
                          onChange={(e) => updateField('coveredBikeParking', Number(e.target.value))}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#595957] mb-1">Open Parking Slots</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.openParking}
                          onChange={(e) => updateField('openParking', Number(e.target.value))}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.evCharging}
                        onChange={(e) => updateField('evCharging', e.target.checked)}
                        className="w-4 h-4 rounded text-[#760517]"
                      />
                      <span className="text-sm font-medium text-[#595957]">
                        Dedicated EV Charging Point Available in Parking Slot
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 3: PRICING & LOAN BUILDER
              ====================================================================== */}
              {currentStep === 3 && (
                <div className="space-y-7">
                  {formData.listingType === 'For Sale' ? (
                    <>
                      <div className="bg-[#FAF7F2] border border-[#A57F38] rounded-2xl p-5 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
                          <div>
                            <label className="block text-sm font-bold text-[#595957] mb-1.5">
                              Expected Sale Price (₹) *
                            </label>
                            <input
                              type="number"
                              value={formData.expectedPrice}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateField('expectedPrice', val);
                                updateField('loanAmount', String(Math.round(Number(val || 0) * 0.7)));
                              }}
                              className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
                                stepErrors.expectedPrice ? 'border-[#760517]' : 'border-[#E8DFD1]'
                              }`}
                            />
                            <span className="text-xs font-semibold text-[#760517] mt-1 block">
                              Formatted: {formatCurrency(formData.expectedPrice)}
                            </span>
                            {stepErrors.expectedPrice && (
                              <p className="text-xs text-[#760517] mt-1">{stepErrors.expectedPrice}</p>
                            )}
                          </div>

                          <div className="bg-white p-4 rounded-xl border border-[#E8DFD1] flex items-center justify-between">
                            <div>
                              <span className="text-xs text-[#595957] block">Auto-Calculated Rate</span>
                              <span className="text-lg font-extrabold text-[#760517]">
                                ₹{pricePerSqFt.toLocaleString('en-IN')}{' '}
                                <span className="text-xs font-normal text-[#595957]">/ sq. ft.</span>
                              </span>
                            </div>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={formData.priceNegotiable}
                                onChange={(e) => updateField('priceNegotiable', e.target.checked)}
                                className="w-4 h-4 rounded text-[#760517]"
                              />
                              <span className="text-xs font-semibold text-[#595957]">Negotiable</span>
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#595957] mb-1.5">
                            Society Maintenance Charges (₹)
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="number"
                              value={formData.maintenanceAmount}
                              onChange={(e) => updateField('maintenanceAmount', e.target.value)}
                              className="flex-1 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                            />
                            <select
                              value={formData.maintenanceFrequency}
                              onChange={(e) => updateField('maintenanceFrequency', e.target.value)}
                              className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-sm"
                            >
                              <option value="Monthly">Monthly</option>
                              <option value="Annual">Annual</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-col justify-center gap-2.5 pt-2">
                          <label className="flex items-center gap-2 text-sm text-[#595957] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.clubMembershipIncluded}
                              onChange={(e) => updateField('clubMembershipIncluded', e.target.checked)}
                              className="rounded text-[#760517]"
                            />
                            <span>Club Membership Included in Price</span>
                          </label>
                          <label className="flex items-center gap-2 text-sm text-[#595957] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.parkingChargesIncluded}
                              onChange={(e) => updateField('parkingChargesIncluded', e.target.checked)}
                              className="rounded text-[#760517]"
                            />
                            <span>Covered Parking Included in Price</span>
                          </label>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-bold text-[#595957] mb-1.5">
                            Expected Monthly Rent (₹) *
                          </label>
                          <input
                            type="number"
                            value={formData.monthlyRent}
                            onChange={(e) => {
                              const rent = e.target.value;
                              updateField('monthlyRent', rent);
                              updateField(
                                'securityDepositAmount',
                                String(Number(rent || 0) * formData.securityDepositMonths)
                              );
                            }}
                            className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
                              stepErrors.monthlyRent ? 'border-[#760517]' : 'border-[#E8DFD1]'
                            }`}
                          />
                          {stepErrors.monthlyRent && (
                            <p className="text-xs text-[#760517] mt-1">{stepErrors.monthlyRent}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-[#595957] mb-1.5">
                            Maintenance Charges
                          </label>
                          <div className="flex gap-2">
                            <select
                              value={formData.rentMaintenanceType}
                              onChange={(e) => updateField('rentMaintenanceType', e.target.value)}
                              className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-3 text-sm font-medium"
                            >
                              <option value="Included">Included in Rent</option>
                              <option value="Extra">Extra Monthly</option>
                            </select>
                            {formData.rentMaintenanceType === 'Extra' && (
                              <input
                                type="number"
                                placeholder="₹ / month"
                                value={formData.rentMaintenanceAmount}
                                onChange={(e) => updateField('rentMaintenanceAmount', e.target.value)}
                                className="flex-1 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-3 text-sm"
                              />
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#595957] mb-1">
                            Security Deposit (Months of Rent)
                          </label>
                          <div className="flex gap-2">
                            {[1, 2, 3, 6, 10].map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => {
                                  updateField('securityDepositMonths', m);
                                  updateField('securityDepositAmount', String(Number(formData.monthlyRent || 0) * m));
                                }}
                                className={`flex-1 py-2 rounded-lg text-xs font-bold border ${
                                  formData.securityDepositMonths === m
                                    ? 'bg-[#760517] text-white border-[#760517]'
                                    : 'bg-white text-[#595957] border-[#E8DFD1]'
                                }`}
                              >
                                {m}M
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#595957] mb-1">
                            Total Security Deposit Amount (₹)
                          </label>
                          <input
                            type="number"
                            value={formData.securityDepositAmount}
                            onChange={(e) => updateField('securityDepositAmount', e.target.value)}
                            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-sm font-bold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#595957] mb-1">
                            Lock-in Period (Months)
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={formData.lockInMonths}
                            onChange={(e) => updateField('lockInMonths', e.target.value)}
                            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#595957] mb-1">
                            Notice Period (Months)
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={formData.noticePeriodMonths}
                            onChange={(e) => updateField('noticePeriodMonths', e.target.value)}
                            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#595957] mb-2">
                          Preferred Tenant Profile (Multi-Selection)
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                          {PREFERRED_TENANT_OPTIONS.map((tenant) => {
                            const active = formData.preferredTenants.includes(tenant);
                            return (
                              <button
                                key={tenant}
                                type="button"
                                onClick={() => toggleArrayItem('preferredTenants', tenant)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                                  active
                                    ? 'bg-[#760517] text-white border-[#760517]'
                                    : 'bg-white text-[#595957] border-[#E8DFD1] hover:bg-[#FAF7F2]'
                                }`}
                              >
                                {active && <Check className="w-3.5 h-3.5" />}
                                <span>{tenant}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* =====================================================================
                  STEP 4: AMENITIES & INSIGHTS
              ====================================================================== */}
              {currentStep === 4 && (
                <div className="space-y-8">
                  {/* Utilities & Power Backup */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#A57F38]">
                      Utilities & Power Backup
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-[#595957] mb-2">
                          Power Backup
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {['None', 'Partial', '100% Full'].map((pb) => (
                            <button
                              key={pb}
                              type="button"
                              onClick={() => updateField('powerBackup', pb)}
                              className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
                                formData.powerBackup === pb
                                  ? 'bg-[#760517] text-white border-[#760517] shadow-sm'
                                  : 'bg-white text-[#595957] border-[#E8DFD1] hover:border-[#A57F38]'
                              }`}
                            >
                              {pb}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#595957] mb-2">
                          Water Supply Availability
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {WATER_SUPPLY_OPTIONS.map((ws) => (
                            <button
                              key={ws}
                              type="button"
                              onClick={() => updateField('waterSupply', ws)}
                              className={`py-2.5 px-2.5 rounded-xl text-xs font-semibold border transition ${
                                formData.waterSupply === ws
                                  ? 'bg-[#760517] text-white border-[#760517] shadow-sm'
                                  : 'bg-white text-[#595957] border-[#E8DFD1] hover:border-[#A57F38]'
                              }`}
                            >
                              {ws}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.pipedGas}
                        onChange={(e) => updateField('pipedGas', e.target.checked)}
                        className="w-4 h-4 rounded text-[#760517]"
                      />
                      <span className="text-sm font-semibold text-[#595957]">
                        Piped Gas Connection Installed
                      </span>
                    </label>
                  </div>

                  {/* Security & Access */}
                  <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#A57F38] flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-[#760517]" /> Security & Access Control
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {SECURITY_OPTIONS.map((sec) => {
                        const checked = formData.securityFeatures.includes(sec);
                        return (
                          <button
                            key={sec}
                            type="button"
                            onClick={() => toggleArrayItem('securityFeatures', sec)}
                            className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
                              checked
                                ? 'bg-[#FAF7F2] border-[#A57F38] text-[#760517]'
                                : 'bg-white border-[#E8DFD1] text-[#595957] hover:bg-[#FAF7F2]'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${checked ? 'text-[#A57F38]' : 'text-[#E8DFD1]'}`}
                            />
                            <span>{sec}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lifestyle & Society Amenities */}
                  <div className="space-y-3 pt-4 border-t border-[#E8DFD1]">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#A57F38]">
                      Lifestyle & Society Amenities
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {LIFESTYLE_OPTIONS.map((item) => {
                        const checked = formData.lifestyleFeatures.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleArrayItem('lifestyleFeatures', item)}
                            className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition ${
                              checked
                                ? 'bg-[#FAF7F2] border-[#A57F38] text-[#760517]'
                                : 'bg-white border-[#E8DFD1] text-[#595957] hover:bg-[#FAF7F2]'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${checked ? 'text-[#A57F38]' : 'text-[#E8DFD1]'}`}
                            />
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Ventilation, Noise & Multi-Selection Pet Accommodation */}
                  <div className="space-y-4 pt-4 border-t border-[#E8DFD1]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1.5">
                          Cross-Ventilation Rating
                        </label>
                        <select
                          value={formData.crossVentilation}
                          onChange={(e) => updateField('crossVentilation', e.target.value)}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['High', 'Moderate', 'Low'].map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#595957] mb-1.5 flex items-center gap-1">
                          <Volume2 className="w-3.5 h-3.5 text-[#A57F38]" /> Ambient Noise Level
                        </label>
                        <select
                          value={formData.ambientNoise}
                          onChange={(e) => updateField('ambientNoise', e.target.value)}
                          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['Quiet Residential', 'Moderate Traffic', 'Lively Main Road'].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#595957] mb-2 flex items-center gap-1">
                        <PawPrint className="w-3.5 h-3.5 text-[#A57F38]" /> Pet Accommodation / Pet-Friendly Policy (Multi-Selection)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PET_ACCOMMODATION_OPTIONS.map((petOption) => {
                          const selected = Array.isArray(formData.petPolicy)
                            ? formData.petPolicy.includes(petOption)
                            : formData.petPolicy === petOption;
                          return (
                            <button
                              key={petOption}
                              type="button"
                              onClick={() => toggleArrayItem('petPolicy', petOption)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                                selected
                                  ? 'bg-[#760517] text-white border-[#760517]'
                                  : 'bg-white text-[#595957] border-[#E8DFD1] hover:bg-[#FAF7F2]'
                              }`}
                            >
                              {selected && <Check className="w-3.5 h-3.5" />}
                              <span>{petOption}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Neighborhood Micro-Insights */}
                  <div className="space-y-4 pt-4 border-t border-[#E8DFD1]">
                    <h3 className="text-base font-bold text-[#760517] flex items-center gap-2">
                      <Heart className="w-4 h-4 text-[#A57F38]" />
                      Neighborhood Micro-Insights
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        { key: 'walkMetroMins', label: 'Near Metro / Transit', icon: Train },
                        { key: 'walkGroceryMins', label: 'Near Grocery Store', icon: ShoppingBag },
                        { key: 'walkParkMins', label: 'Near Public Park', icon: Trees },
                        { key: 'walkHospitalMins', label: 'Near Hospital', icon: Stethoscope },
                        { key: 'walkSchoolMins', label: 'Near School', icon: School },
                        { key: 'walkBankMins', label: 'Near Bank', icon: Landmark },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div key={item.key} className="p-3 rounded-xl border border-[#E8DFD1] bg-white">
                            <span className="text-xs font-semibold text-[#595957] flex items-center gap-1.5 mb-1.5">
                              <Icon className="w-3.5 h-3.5 text-[#A57F38]" /> {item.label}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                min="1"
                                value={formData[item.key]}
                                onChange={(e) => updateField(item.key, e.target.value)}
                                className="w-16 rounded-lg border border-[#E8DFD1] px-2.5 py-1 text-sm font-bold"
                              />
                              <span className="text-xs text-[#595957]">mins</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#595957] mb-1.5">
                        Property Highlight Note
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share daily-life highlights about this property and neighborhood..."
                        value={formData.ownerPersonalNote}
                        onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
                        className="w-full rounded-2xl border border-[#E8DFD1] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#A57F38]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 5: MEDIA & PUBLISH
              ====================================================================== */}
              {currentStep === 5 && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-[#760517]">Categorized Property Photos</h3>
                        <p className="text-xs text-[#595957]">
                          Clear photos across rooms and views help buyers and tenants decide faster.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleLoadSamplePhotos}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF7F2] text-[#760517] hover:bg-[#E8DFD1] text-xs font-semibold border border-[#A57F38] transition"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#A57F38]" /> Auto-Fill Sample Photos
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {PHOTO_CATEGORIES.map((cat) => {
                        const uploaded = formData.photos[cat.key];
                        return (
                          <div
                            key={cat.key}
                            className="group relative rounded-2xl border-2 border-dashed border-[#A57F38] hover:border-[#760517] bg-[#FAF7F2] overflow-hidden transition"
                          >
                            {uploaded ? (
                              <div className="relative h-40">
                                <img
                                  src={uploaded.url}
                                  alt={cat.label}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-[#595957]/60 flex flex-col justify-between p-3">
                                  <div className="flex justify-between items-center">
                                    <span className="px-2.5 py-1 rounded-lg bg-[#595957] text-white text-xs font-semibold">
                                      {cat.label}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const copy = { ...formData.photos };
                                        delete copy[cat.key];
                                        updateField('photos', copy);
                                      }}
                                      className="p-1.5 rounded-lg bg-[#760517] text-white hover:bg-[#595957]"
                                      title="Remove photo"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <span className="text-[11px] text-white font-medium truncate">
                                    ✓ {uploaded.name}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <label className="h-40 flex flex-col items-center justify-center p-4 text-center cursor-pointer">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-[#E8DFD1] flex items-center justify-center text-[#760517] mb-2 group-hover:scale-105 transition">
                                  <Upload className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold text-[#595957]">{cat.label}</span>
                                <span className="text-[11px] text-[#595957] mt-0.5">Click to upload JPG/PNG</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handlePhotoUpload(cat.key, e.target.files?.[0])}
                                  className="hidden"
                                />
                              </label>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8DFD1]">
                    <label className="block text-sm font-bold text-[#595957] mb-1.5 flex items-center gap-2">
                      <Video className="w-4 h-4 text-[#A57F38]" />
                      Video Walkthrough / 360° Virtual Tour Link (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://youtube.com/watch?v=... or virtual tour link"
                      value={formData.videoTourUrl}
                      onChange={(e) => updateField('videoTourUrl', e.target.value)}
                      className="w-full rounded-xl border border-[#E8DFD1] bg-white px-4 py-3 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* WIZARD FOOTER NAVIGATION (5 STEPS) */}
              <div className="mt-8 pt-6 border-t border-[#E8DFD1] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#E8DFD1] text-[#595957] font-semibold text-sm hover:bg-[#FAF7F2] disabled:opacity-40 disabled:pointer-events-none transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-3">
                  {currentStep < 5 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#760517] text-white font-semibold text-sm hover:bg-[#595957] shadow-sm transition"
                    >
                      <span>Save & Continue</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinalSubmit}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#760517] text-white font-bold text-sm hover:bg-[#595957] shadow-md transition"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A57F38]" />
                      <span>Publish Property Listing</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* LIVE LISTING PREVIEW MODAL */}
      {showPreview && (
        <LivePreviewModal
          formData={formData}
          wfhScore={wfhScore}
          pricePerSqFt={pricePerSqFt}
          loanSummary={loanSummary}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
}

// ============================================================================
// LIVE LISTING PREVIEW MODAL COMPONENT
// ============================================================================
function LivePreviewModal({ formData, wfhScore, pricePerSqFt, loanSummary, onClose }) {
  const firstPhoto =
    Object.values(formData.photos)[0]?.url ||
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';

  const configLabel =
    formData.configuration === 'Custom' ? formData.customConfig || 'Custom' : formData.configuration;

  const petLabel = Array.isArray(formData.petPolicy)
    ? formData.petPolicy.join(', ') || 'Not Specified'
    : formData.petPolicy;

  return (
    <div className="fixed inset-0 z-50 bg-[#595957]/80 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFDF9] w-full max-w-4xl rounded-3xl shadow-2xl border border-[#E8DFD1] overflow-hidden my-8">
        <div className="bg-[#760517] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Eye className="w-4 h-4 text-[#A57F38]" />
            <span className="text-sm font-bold">ZERO BRIKS — Live Listing Preview</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#FAF7F2]">
            <img src={firstPhoto} alt="Property Cover" className="w-full h-full object-cover" />

            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-[#760517] text-white text-xs font-bold shadow">
                {formData.listingType}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#595957] text-white border border-[#A57F38] text-xs font-bold shadow flex items-center gap-1">
                <Wifi className="w-3.5 h-3.5 text-[#A57F38]" /> Score: {wfhScore}/100
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 text-white bg-[#595957]/85 p-4 rounded-2xl">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  {configLabel} {formData.propertySubType} in {formData.projectName || 'Your Society'}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#A57F38]" />
                  {formData.propertyAddress ? `${formData.propertyAddress}, ` : ''}
                  {formData.locality || 'Locality'}, {formData.city}
                  {formData.nearLandmark ? ` • Near ${formData.nearLandmark}` : ''}
                </p>
              </div>

              <div className="bg-[#760517] border border-[#A57F38] px-4 py-2.5 rounded-2xl text-right">
                <span className="text-xl sm:text-2xl font-extrabold block leading-none">
                  {formData.listingType === 'For Sale'
                    ? formatCurrency(formData.expectedPrice)
                    : `${formatCurrency(formData.monthlyRent)}/mo`}
                </span>
                <span className="text-[11px] text-white/90 mt-1 block">
                  {formData.listingType === 'For Sale'
                    ? `₹${pricePerSqFt.toLocaleString('en-IN')}/sq.ft • Est. EMI ${formatCurrency(loanSummary.emi)}/mo`
                    : `Deposit: ${formatCurrency(formData.securityDepositAmount)}`}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
              <span className="text-xs text-[#595957] block">Carpet / Super Area</span>
              <span className="font-bold text-[#595957]">
                {formData.carpetArea} / {formData.superBuiltUpArea} {formData.areaUnit}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
              <span className="text-xs text-[#595957] block">Furnishing</span>
              <span className="font-bold text-[#595957]">{formData.furnishingStatus}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
              <span className="text-xs text-[#595957] block">Entrance Facing</span>
              <span className="font-bold text-[#595957]">{formData.entranceFacing}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
              <span className="text-xs text-[#595957] block">Parking</span>
              <span className="font-bold text-[#595957]">
                {formData.coveredCarParking} Car {formData.evCharging ? '(EV Ready)' : ''}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-[#A57F38] bg-[#FAF7F2] p-5 space-y-3">
              <h4 className="text-sm font-bold text-[#760517]">Utilities, Furnishings & Policies</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#595957]">
                  Power: {formData.powerBackup}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#595957]">
                  Water: {formData.waterSupply}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#595957]">
                  {formData.ambientNoise}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] font-semibold text-[#595957]">
                  Pets: {petLabel}
                </span>
              </div>
              {formData.preferredTenants.length > 0 && (
                <p className="text-xs text-[#595957]">
                  <strong className="text-[#760517]">Preferred Tenants:</strong> {formData.preferredTenants.join(', ')}
                </p>
              )}
              {formData.furnishingStatus !== 'Unfurnished' && formData.furnishingItems.length > 0 && (
                <p className="text-xs text-[#595957] pt-1">
                  <strong className="text-[#760517]">Furnishings:</strong> {formData.furnishingItems.join(', ')}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-5 space-y-3">
              <h4 className="text-sm font-bold text-[#760517]">Neighborhood & Highlights</h4>
              <p className="text-xs text-[#595957] italic leading-relaxed">
                “{formData.ownerPersonalNote || 'Convenient neighborhood connectivity.'}”
              </p>
              <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-[#760517] pt-1">
                <span>Metro: {formData.walkMetroMins} mins</span>
                <span>Grocery: {formData.walkGroceryMins} mins</span>
                <span>Park: {formData.walkParkMins} mins</span>
                <span>School: {formData.walkSchoolMins} mins</span>
                <span>Bank: {formData.walkBankMins} mins</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#760517] hover:bg-[#595957] text-white font-bold text-xs sm:text-sm transition"
            >
              Back to Form Editor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}