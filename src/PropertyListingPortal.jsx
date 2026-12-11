import React, { useState, useMemo, useEffect } from 'react';
import {
  Building2, MapPin, LayoutGrid, IndianRupee, Sparkles, Award, Camera,
  CheckCircle2, ChevronRight, ChevronLeft, Eye, ShieldCheck, Wifi,
  Sun, Volume2, PawPrint, Zap, FileCheck2, Upload, Plus, Minus,
  Smartphone, Clock, UserCheck, Car, Compass, Home, Trees, Shield,
  Heart, Info, X, Download, Check, AlertCircle, Navigation, Coffee,
  Stethoscope, Train, ShoppingBag, Utensils, Video, FileText, RotateCcw
} from 'lucide-react';

// --- CONSTANTS & OPTIONS ---
const STEPS = [
  { id: 1, title: 'Basic & Owner', subtitle: 'Listing type & verification', icon: UserCheck },
  { id: 2, title: 'Location & Floor', subtitle: 'Address & map pin', icon: MapPin },
  { id: 3, title: 'Specs & Layout', subtitle: 'Rooms, area & furnishing', icon: LayoutGrid },
  { id: 4, title: 'Pricing & Terms', subtitle: 'Financials & preferences', icon: IndianRupee },
  { id: 5, title: 'Amenities', subtitle: 'Utilities, security & club', icon: Sparkles },
  { id: 6, title: 'Unique Insights', subtitle: 'WFH, sunlight & lifestyle', icon: Award },
  { id: 7, title: 'Media & Verify', subtitle: 'Photos & owner badge', icon: Camera },
];

const SUB_TYPES_BY_CATEGORY = {
  Residential: ['Apartment / flat', 'Independent House', 'Villa', 'Builder Floor', 'Studio', 'Penthouse'],
  Commercial: ['Office Space', 'Retail Shop', 'Showroom', 'Co-working Space'],
  Industrial: ['Warehouse', 'Industrial Shed', 'Factory'],
  'Land or Plot': ['Residential Plot', 'Commercial Land', 'Agricultural Land'],
};

const FURNISHING_ITEMS = [
  'Modular Kitchen', 'Wardrobes', 'Air Conditioners (AC)', 'Beds', 'Sofa Set',
  'Dining Table', 'Refrigerator', 'Washing Machine', 'Water Purifier (RO)', 'Geysers'
];

const OVERLOOKING_OPTIONS = ['Main Road', 'Park / Garden', 'Swimming Pool', 'Clubhouse', 'City Skyline', 'Internal Courtyard'];

const BANK_OPTIONS = ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Bank of Baroda', 'PNB'];

const SECURITY_OPTIONS = [
  'Gated Community', '24/7 Security Guard', 'CCTV Surveillance', 'Video Door Phone', 'Biometric / Smart Lock', 'Intercom Facility'
];

const LIFESTYLE_OPTIONS = [
  'Lift / Elevator', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Children’s Play Area',
  'Rainwater Harvesting', 'Waste Disposal', 'Jogging Track', 'Visitor Parking'
];

const FIBER_PROVIDERS = ['JioFiber', 'Airtel Xstream', 'ACT Fibernet', 'Tata Play Fiber', 'Local High-Speed Fiber'];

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
  // Step 1
  listingType: 'For Sale',
  propertyCategory: 'Residential',
  propertySubType: 'Apartment',
  ownerName: '',
  mobileNumber: '',
  isMobileVerified: false,
  whatsappOptIn: true,
  email: '',
  contactStartHour: '10:00',
  contactEndHour: '19:00',
  ownershipAuthority: 'Sole Owner',

  // Step 2
  projectName: '',
  streetAddress: '',
  landmark: '',
  city: 'Pune',
  locality: '',
  pinCode: '',
  latitude: 18.5590,
  longitude: 73.7868,
  mapPinPercent: { x: 48, y: 45 },
  floorNumber: '7',
  totalFloors: '14',
  wingName: 'Tower B',

  // Step 3
  configuration: '3 BHK',
  customConfig: '',
  areaUnit: 'sq. ft.',
  carpetArea: '1250',
  builtUpArea: '1480',
  superBuiltUpArea: '1690',
  bedrooms: 3,
  bathrooms: 3,
  balconies: 2,
  servantRoom: false,
  studyRoom: true,
  poojaRoom: true,
  furnishingStatus: 'Semi-Furnished',
  furnishingItems: ['Modular Kitchen', 'Wardrobes', 'Air Conditioners (AC)', 'Water Purifier (RO)', 'Geysers'],
  propertyAge: '1–5 yrs',
  possessionStatus: 'Ready to Move',
  availableFrom: '2026-12-15',
  entranceFacing: 'East',
  overlooking: ['Park / Garden', 'Swimming Pool'],
  coveredCarParking: 2,
  coveredBikeParking: 1,
  openParking: 0,
  evCharging: true,

  // Step 4 - Sale
  expectedPrice: '14500000',
  priceNegotiable: true,
  maintenanceAmount: '4500',
  maintenanceFrequency: 'Monthly',
  clubMembershipIncluded: true,
  parkingChargesIncluded: true,
  ownershipType: 'Freehold',
  approvedBanks: ['SBI', 'HDFC Bank', 'ICICI Bank'],

  // Step 4 - Rent/Lease/PG
  monthlyRent: '42000',
  rentMaintenanceType: 'Extra',
  rentMaintenanceAmount: '4500',
  securityDepositAmount: '126000',
  securityDepositMonths: 3,
  lockInMonths: '6',
  noticePeriodMonths: '2',
  preferredTenants: ['Family', 'Company Lease'],

  // Step 5
  powerBackup: '100% Full',
  waterSupply: 'Both',
  pipedGas: true,
  securityFeatures: ['Gated Community', '24/7 Security Guard', 'CCTV Surveillance', 'Video Door Phone'],
  lifestyleFeatures: ['Lift / Elevator', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Children’s Play Area', 'Rainwater Harvesting'],

  // Step 6 - Unique Differentiators
  fiberProviders: ['JioFiber', 'Airtel Xstream'],
  mobileSignal: 'Strong',
  dedicatedWorkNook: true,
  sunlightHours: 'Morning Sun',
  crossVentilation: 'High',
  ambientNoise: 'Quiet Residential',
  petPolicy: 'Dogs & Cats Allowed',
  dietaryPreference: 'No Restriction',
  lifestyleRules: 'No Restrictions',
  customLifestyleNote: '',
  summerElectricityBill: '3800',
  winterElectricityBill: '2100',
  monthlyWaterGasBill: '1200',
  recentRenovations: 'Installed acoustic double-glazed sliding windows and refreshed modular kitchen hardware.',
  renovationYear: '2025',
  walkMetroMins: '8',
  walkGroceryMins: '3',
  walkParkMins: '2',
  walkHospitalMins: '10',
  ownerPersonalNote: 'Waking up to birdsong overlooking the central podium garden while being 8 minutes from the Metro station makes this home extraordinarily peaceful yet super connected.',

  // Step 7 - Media & Verification
  photos: {},
  videoTourUrl: '',
  verificationDocType: 'Electricity Bill',
  verificationDocName: '',
  isOwnerVerifiedBadge: false,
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
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSaved, setLastSaved] = useState('Just now');
  const [stepErrors, setStepErrors] = useState({});

  // Auto-save indicator simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      const now = new Date();
      setLastSaved(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 800);
    return () => clearTimeout(timer);
  }, [formData]);

  // Update helper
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

  // Toggle array item helper
  const toggleArrayItem = (field, item) => {
    setFormData((prev) => {
      const list = prev[field] || [];
      const exists = list.includes(item);
      return {
        ...prev,
        [field]: exists ? list.filter((i) => i !== item) : [...list, item],
      };
    });
  };

  // Calculate WFH Readiness Score (0 - 100)
  const wfhScore = useMemo(() => {
    let score = 15; // Base score
    // Fiber providers (up to 30 pts)
    const fiberCount = formData.fiberProviders.length;
    if (fiberCount >= 2) score += 30;
    else if (fiberCount === 1) score += 20;

    // Mobile signal (up to 20 pts)
    if (formData.mobileSignal === 'Strong') score += 20;
    else if (formData.mobileSignal === 'Average') score += 10;

    // Dedicated work nook or study room (up to 15 pts)
    if (formData.dedicatedWorkNook) score += 10;
    if (formData.studyRoom) score += 5;

    // Power backup from Step 5 (up to 15 pts)
    if (formData.powerBackup === '100% Full') score += 15;
    else if (formData.powerBackup === 'Partial') score += 8;

    // Quiet ambient noise bonus (up to 5 pts)
    if (formData.ambientNoise === 'Quiet Residential') score += 5;

    return Math.min(100, score);
  }, [
    formData.fiberProviders,
    formData.mobileSignal,
    formData.dedicatedWorkNook,
    formData.studyRoom,
    formData.powerBackup,
    formData.ambientNoise,
  ]);

  // Calculate Price per sq. ft.
  const pricePerSqFt = useMemo(() => {
    const price = Number(formData.expectedPrice);
    const area = Number(formData.carpetArea) || Number(formData.builtUpArea);
    if (!price || !area) return 0;
    const areaInSqFt = formData.areaUnit === 'sq. m.' ? area * 10.7639 : area;
    return Math.round(price / areaInSqFt);
  }, [formData.expectedPrice, formData.carpetArea, formData.builtUpArea, formData.areaUnit]);

  // Overall completion percentage
  const completionPercent = useMemo(() => {
    let filled = 0;
    const checks = [
      formData.ownerName,
      formData.mobileNumber,
      formData.projectName,
      formData.locality,
      formData.carpetArea,
      formData.listingType === 'For Sale' ? formData.expectedPrice : formData.monthlyRent,
      formData.fiberProviders.length > 0,
      formData.ownerPersonalNote,
      Object.keys(formData.photos).length > 0,
    ];
    checks.forEach((c) => {
      if (c) filled++;
    });
    return Math.round((filled / checks.length) * 100);
  }, [formData]);

  // OTP Handlers
  const handleSendOtp = () => {
    if (!formData.mobileNumber || formData.mobileNumber.replace(/\D/g, '').length < 10) {
      setOtpError('Please enter a valid 10-digit mobile number first.');
      return;
    }
    setOtpError('');
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim().length !== 4) {
      setOtpError('Enter any 4-digit demo OTP (e.g. 1234)');
      return;
    }
    setOtpError('');
    updateField('isMobileVerified', true);
    setOtpSent(false);
  };

  // Interactive Map Pin Drop Handler
  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
    // Map relative offset around Pune center
    const newLat = (18.52 + (0.5 - yPct / 100) * 0.14).toFixed(4);
    const newLng = (73.85 + (xPct / 100 - 0.5) * 0.18).toFixed(4);
    setFormData((prev) => ({
      ...prev,
      mapPinPercent: { x: xPct, y: yPct },
      latitude: Number(newLat),
      longitude: Number(newLng),
    }));
  };

  // Photo Upload Handler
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
        name: `${cat.key}_verified.jpg`,
      };
    });
    updateField('photos', sampleMap);
  };

  // Verification Doc Upload Handler
  const handleVerificationDocUpload = (file) => {
    if (!file) return;
    setFormData((prev) => ({
      ...prev,
      verificationDocName: file.name,
      isOwnerVerifiedBadge: true,
    }));
  };

  // Step Validation
  const validateStep = (step) => {
    const errors = {};
    if (step === 1) {
      if (!formData.ownerName.trim()) errors.ownerName = 'Owner full name is required';
      if (!formData.mobileNumber.trim()) errors.mobileNumber = 'Mobile number is required';
    }
    if (step === 2) {
      if (!formData.projectName.trim()) errors.projectName = 'Project or building name is required';
      if (!formData.locality.trim()) errors.locality = 'Locality or sector is required';
    }
    if (step === 3) {
      if (!formData.carpetArea || Number(formData.carpetArea) <= 0) {
        errors.carpetArea = 'Please enter valid carpet area';
      }
    }
    if (step === 4) {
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
      setCurrentStep((prev) => Math.min(7, prev + 1));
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
        wfhReadinessScore: wfhScore,
        pricePerSqFt: formData.listingType === 'For Sale' ? pricePerSqFt : null,
        submittedAt: new Date().toISOString(),
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `property-listing-${formData.projectName.toLowerCase().replace(/\s+/g, '-') || 'draft'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // --- SUBMITTED CONFIRMATION VIEW ---
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white text-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">Property Listing Published!</h1>
            <p className="text-emerald-50 mt-2 text-sm sm:text-base">
              Your property at <span className="font-semibold">{formData.projectName || 'Your Residence'}</span> is now live with high-converting insights.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-xs text-slate-500 block">Listing Type</span>
                <span className="font-bold text-slate-800">{formData.listingType}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-xs text-slate-500 block">Configuration</span>
                <span className="font-bold text-slate-800">
                  {formData.configuration === 'Custom' ? formData.customConfig : formData.configuration}
                </span>
              </div>
              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                <span className="text-xs text-emerald-700 block">WFH Score</span>
                <span className="font-bold text-emerald-800">{wfhScore}/100</span>
              </div>
              <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                <span className="text-xs text-indigo-700 block">Owner Status</span>
                <span className="font-bold text-indigo-800">
                  {formData.isOwnerVerifiedBadge ? 'Verified ✓' : 'Standard'}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Headline Quote:</span>
                <span className="font-semibold text-slate-900">
                  {formData.listingType === 'For Sale'
                    ? `${formatCurrency(formData.expectedPrice)} (${formatCurrency(pricePerSqFt)}/sq.ft)`
                    : `${formatCurrency(formData.monthlyRent)} / month`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-medium text-slate-800">
                  {formData.locality}, {formData.city} ({formData.latitude}, {formData.longitude})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Photos Uploaded:</span>
                <span className="font-medium text-slate-800">{Object.keys(formData.photos).length} / 7 categories</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <button
                onClick={() => setShowPreview(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition shadow-sm"
              >
                <Eye className="w-4 h-4" /> View Live Buyer Card
              </button>
              <button
                onClick={downloadJsonSchema}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 text-white font-semibold hover:bg-slate-900 transition shadow-sm"
              >
                <Download className="w-4 h-4" /> Export Listing JSON
              </button>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setCurrentStep(1);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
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
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      {/* TOP HEADER BAR */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-base sm:text-lg tracking-tight block leading-none">
                PropDirect<span className="text-indigo-600">.owner</span>
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">Zero-Brokerage Owner Listing Studio</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Draft saved {lastSaved}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 font-semibold text-xs sm:text-sm transition"
            >
              <Eye className="w-4 h-4" />
              <span>Live Listing Preview</span>
            </button>
          </div>
        </div>

        {/* MOBILE HORIZONTAL STEP BAR */}
        <div className="lg:hidden overflow-x-auto border-t border-slate-100 bg-white px-4 py-2.5 flex items-center gap-2">
          {STEPS.map((step) => {
            const active = currentStep === step.id;
            const completed = currentStep > step.id;
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : completed
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <span>{step.id}.</span>
                <span>{step.title}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT STICKY SIDEBAR (STEPPER + LIVE METRICS) */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 space-y-5">
            {/* Step Navigation Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4">
              <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Listing Progress</span>
                <span className="text-xs font-bold text-indigo-600">{completionPercent}% Complete</span>
              </div>

              <nav className="space-y-1">
                {STEPS.map((step) => {
                  const Icon = step.icon;
                  const isActive = currentStep === step.id;
                  const isDone = currentStep > step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setCurrentStep(step.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : isDone
                          ? 'hover:bg-slate-50 text-slate-800'
                          : 'hover:bg-slate-50 text-slate-500'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : isDone
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold truncate">
                          {step.id}. {step.title}
                        </div>
                        <div className={`text-xs truncate ${isActive ? 'text-indigo-100' : 'text-slate-400'}`}>
                          {step.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Live WFH Readiness & Trust Score Widget */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-5 text-white shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5" /> Live WFH Score
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {wfhScore >= 80 ? 'Remote-Ready Pro' : wfhScore >= 55 ? 'Good Setup' : 'Basic'}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold">{wfhScore}</span>
                <span className="text-sm text-slate-400">/ 100</span>
              </div>

              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-500"
                  style={{ width: `${wfhScore}%` }}
                />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Listings with WFH scores above 80 receive <span className="text-white font-semibold">2.4x more</span> qualified inquiries.
              </p>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Owner Verification:</span>
                {formData.isOwnerVerifiedBadge ? (
                  <span className="text-emerald-300 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Badge Active
                  </span>
                ) : (
                  <span className="text-amber-300">Pending Doc (Step 7)</span>
                )}
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN FORM PANEL */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
              {/* STEP HEADER */}
              <div className="border-b border-slate-100 pb-5 mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Step {currentStep} of 7
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                    {STEPS[currentStep - 1].title}
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">{STEPS[currentStep - 1].subtitle}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-slate-400 block">Listing Mode</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {formData.listingType} • {formData.propertySubType}
                  </span>
                </div>
              </div>

              {/* =====================================================================
                  STEP 1: BASIC LISTING & OWNER DETAILS
              ====================================================================== */}
              {currentStep === 1 && (
                <div className="space-y-7">
                  {/* Listing Type Radio Pills */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-2.5">
                      I want to list this property for *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {['For Sale', 'For Rent', 'Lease', 'PG or Co-living'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => updateField('listingType', type)}
                          className={`py-3 px-4 rounded-xl border text-sm font-semibold transition flex items-center justify-center gap-2 ${
                            formData.listingType === type
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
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
                      <label className="block text-sm font-semibold text-slate-800 mb-2">
                        Property Category *
                      </label>
                      <select
                        value={formData.propertyCategory}
                        onChange={(e) => {
                          const newCat = e.target.value;
                          updateField('propertyCategory', newCat);
                          updateField('propertySubType', SUB_TYPES_BY_CATEGORY[newCat][0]);
                        }}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {Object.keys(SUB_TYPES_BY_CATEGORY).map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-2">
                        Property Sub-Type *
                      </label>
                      <select
                        value={formData.propertySubType}
                        onChange={(e) => updateField('propertySubType', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {(SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || []).map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Owner Verification & Contact */}
                  <div className="pt-4 border-t border-slate-100 space-y-5">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-indigo-600" />
                      Owner Verification & Contact Preferences
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Owner Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Rajeshwar Kulkarni"
                          value={formData.ownerName}
                          onChange={(e) => updateField('ownerName', e.target.value)}
                          className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                            stepErrors.ownerName ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                          }`}
                        />
                        {stepErrors.ownerName && (
                          <p className="text-xs text-rose-600 mt-1">{stepErrors.ownerName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="owner@example.com"
                          value={formData.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>

                    {/* Mobile with Simulated Interactive OTP Verification */}
                    <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                        <div className="flex-1">
                          <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                            Mobile Number (OTP Verified) *
                          </label>
                          <div className="relative">
                            <Smartphone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                            <input
                              type="tel"
                              placeholder="+91 98765 43210"
                              value={formData.mobileNumber}
                              disabled={formData.isMobileVerified}
                              onChange={(e) => updateField('mobileNumber', e.target.value)}
                              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
                            />
                          </div>
                        </div>

                        {formData.isMobileVerified ? (
                          <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-100 text-emerald-800 font-semibold text-sm border border-emerald-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Verified ✓</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            className="px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition shrink-0"
                          >
                            {otpSent ? 'Resend OTP' : 'Send OTP'}
                          </button>
                        )}
                      </div>

                      {otpSent && !formData.isMobileVerified && (
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <input
                            type="text"
                            maxLength={4}
                            placeholder="4-digit OTP (e.g. 1234)"
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                            className="w-48 rounded-xl border border-indigo-300 bg-white px-4 py-2.5 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                          <button
                            type="button"
                            onClick={handleVerifyOtp}
                            className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition"
                          >
                            Confirm Code
                          </button>
                          <span className="text-xs text-slate-500">Demo tip: Enter any 4 digits</span>
                        </div>
                      )}

                      {otpError && <p className="text-xs text-rose-600 font-medium">{otpError}</p>}
                      {stepErrors.mobileNumber && (
                        <p className="text-xs text-rose-600 font-medium">{stepErrors.mobileNumber}</p>
                      )}

                      <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={formData.whatsappOptIn}
                          onChange={(e) => updateField('whatsappOptIn', e.target.checked)}
                          className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-slate-700">
                          Receive instant buyer/tenant inquiries & visit requests on WhatsApp
                        </span>
                      </label>
                    </div>

                    {/* Preferred Contact Hours & Co-Owner Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-2 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-500" />
                          Preferred Contact Hours
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="time"
                            value={formData.contactStartHour}
                            onChange={(e) => updateField('contactStartHour', e.target.value)}
                            className="flex-1 rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                          />
                          <span className="text-slate-400 text-sm">to</span>
                          <input
                            type="time"
                            value={formData.contactEndHour}
                            onChange={(e) => updateField('contactEndHour', e.target.value)}
                            className="flex-1 rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-2">
                          Co-Owner / Power of Attorney Status
                        </label>
                        <div className="grid grid-cols-1 gap-2">
                          {['Sole Owner', 'Joint Owner', 'Authorized Representative'].map((auth) => (
                            <label
                              key={auth}
                              className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-sm cursor-pointer transition ${
                                formData.ownershipAuthority === auth
                                  ? 'border-indigo-500 bg-indigo-50/70 text-indigo-900 font-semibold'
                                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <input
                                type="radio"
                                name="ownershipAuthority"
                                checked={formData.ownershipAuthority === auth}
                                onChange={() => updateField('ownershipAuthority', auth)}
                                className="text-indigo-600"
                              />
                              <span>{auth}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 2: LOCATION & NEIGHBORHOOD
              ====================================================================== */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Project / Society / Building Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Blue Ridge Township"
                        value={formData.projectName}
                        onChange={(e) => updateField('projectName', e.target.value)}
                        className={`w-full rounded-xl border px-4 py-3 text-sm ${
                          stepErrors.projectName ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                        }`}
                      />
                      {stepErrors.projectName && (
                        <p className="text-xs text-rose-600 mt-1">{stepErrors.projectName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Locality / Sector *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Hinjawadi Phase 1 / Baner"
                        value={formData.locality}
                        onChange={(e) => updateField('locality', e.target.value)}
                        className={`w-full rounded-xl border px-4 py-3 text-sm ${
                          stepErrors.locality ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                        }`}
                      />
                      {stepErrors.locality && (
                        <p className="text-xs text-rose-600 mt-1">{stepErrors.locality}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Complete Street Address & Landmark
                    </label>
                    <input
                      type="text"
                      placeholder="Plot No, Street Name, Near Prominent Landmark"
                      value={formData.streetAddress}
                      onChange={(e) => updateField('streetAddress', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1.5">City</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1.5">Landmark</label>
                      <input
                        type="text"
                        placeholder="e.g. Opposite Metro Station"
                        value={formData.landmark}
                        onChange={(e) => updateField('landmark', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1.5">PIN Code</label>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="411057"
                        value={formData.pinCode}
                        onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  {/* Interactive Map Pin Dropper */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                        <Navigation className="w-4 h-4 text-indigo-600" />
                        Interactive Map Pin Drop (Click anywhere on map to adjust)
                      </label>
                      <span className="text-xs font-mono bg-slate-100 px-2.5 py-1 rounded-lg text-slate-700">
                        Lat: {formData.latitude}° N, Lng: {formData.longitude}° E
                      </span>
                    </div>

                    <div
                      onClick={handleMapClick}
                      className="relative w-full h-56 rounded-2xl border-2 border-slate-200 overflow-hidden cursor-crosshair select-none bg-emerald-50/60"
                      style={{
                        backgroundImage:
                          'radial-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
                        backgroundSize: '20px 20px, 60px 60px, 60px 60px',
                      }}
                    >
                      {/* Decorative Roads & Park Blocks */}
                      <div className="absolute inset-x-0 top-1/2 h-3 bg-white/90 border-y border-slate-300/70 -translate-y-1/2" />
                      <div className="absolute inset-y-0 left-1/3 w-3 bg-white/90 border-x border-slate-300/70" />
                      <div className="absolute top-6 right-10 w-24 h-16 rounded-xl bg-emerald-200/60 border border-emerald-300/60 flex items-center justify-center text-[10px] font-semibold text-emerald-800">
                        Central Park
                      </div>
                      <div className="absolute bottom-6 left-10 w-28 h-12 rounded-xl bg-sky-200/60 border border-sky-300/60 flex items-center justify-center text-[10px] font-semibold text-sky-800">
                        Riverfront Metro
                      </div>

                      {/* Dropped Pin */}
                      <div
                        className="absolute -translate-x-1/2 -translate-y-full transition-all duration-200 pointer-events-none"
                        style={{
                          left: `${formData.mapPinPercent.x}%`,
                          top: `${formData.mapPinPercent.y}%`,
                        }}
                      >
                        <div className="bg-slate-900 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap mb-1">
                          {formData.projectName || 'Property Location'}
                        </div>
                        <div className="w-8 h-8 mx-auto bg-indigo-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-white">
                          <MapPin className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floor & Tower Details */}
                  <div className="pt-3 border-t border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800 mb-3">Floor & Tower Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Floor Number</label>
                        <input
                          type="text"
                          placeholder="e.g. 7 (or Ground)"
                          value={formData.floorNumber}
                          onChange={(e) => updateField('floorNumber', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Total Floors in Building
                        </label>
                        <input
                          type="number"
                          placeholder="e.g. 14"
                          value={formData.totalFloors}
                          onChange={(e) => updateField('totalFloors', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Wing / Tower Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Tower B / Wing A"
                          value={formData.wingName}
                          onChange={(e) => updateField('wingName', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 3: PROPERTY SPECIFICATIONS & LAYOUT
              ====================================================================== */}
              {currentStep === 3 && (
                <div className="space-y-7">
                  {/* Configuration */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-2">Configuration</label>
                    <div className="flex flex-wrap gap-2.5">
                      {['1 RK', '1 BHK', '2 BHK', '3 BHK', '4+ BHK', 'Custom'].map((cfg) => (
                        <button
                          key={cfg}
                          type="button"
                          onClick={() => updateField('configuration', cfg)}
                          className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
                            formData.configuration === cfg
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          {cfg}
                        </button>
                      ))}
                    </div>
                    {formData.configuration === 'Custom' && (
                      <input
                        type="text"
                        placeholder="Specify custom configuration (e.g. 5 BHK Duplex)"
                        value={formData.customConfig}
                        onChange={(e) => updateField('customConfig', e.target.value)}
                        className="mt-3 w-full sm:w-80 rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                    )}
                  </div>

                  {/* Area Metrics with Unit Toggle */}
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-800">Area Metrics *</span>
                      <div className="inline-flex rounded-lg bg-slate-200 p-0.5 text-xs font-semibold">
                        {['sq. ft.', 'sq. m.'].map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => updateField('areaUnit', unit)}
                            className={`px-3 py-1 rounded-md transition ${
                              formData.areaUnit === unit ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                            }`}
                          >
                            {unit}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Carpet Area ({formData.areaUnit}) *
                        </label>
                        <input
                          type="number"
                          value={formData.carpetArea}
                          onChange={(e) => updateField('carpetArea', e.target.value)}
                          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm ${
                            stepErrors.carpetArea ? 'border-rose-400' : 'border-slate-300'
                          }`}
                        />
                        {stepErrors.carpetArea && (
                          <p className="text-xs text-rose-600 mt-1">{stepErrors.carpetArea}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Built-up Area ({formData.areaUnit})
                        </label>
                        <input
                          type="number"
                          value={formData.builtUpArea}
                          onChange={(e) => updateField('builtUpArea', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Super Built-up ({formData.areaUnit})
                        </label>
                        <input
                          type="number"
                          value={formData.superBuiltUpArea}
                          onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Room Breakdown Steppers + Additional Rooms */}
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-slate-800">Room Breakdown</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { key: 'bedrooms', label: 'Bedrooms' },
                        { key: 'bathrooms', label: 'Bathrooms' },
                        { key: 'balconies', label: 'Balconies' },
                      ].map((room) => (
                        <div
                          key={room.key}
                          className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white"
                        >
                          <span className="text-sm font-semibold text-slate-700">{room.label}</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => updateField(room.key, Math.max(0, formData[room.key] - 1))}
                              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-5 text-center font-bold text-sm">{formData[room.key]}</span>
                            <button
                              type="button"
                              onClick={() => updateField(room.key, formData[room.key] + 1)}
                              className="w-8 h-8 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 flex items-center justify-center"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      {[
                        { key: 'servantRoom', label: 'Servant Room' },
                        { key: 'studyRoom', label: 'Study / Home Office Room' },
                        { key: 'poojaRoom', label: 'Pooja Room' },
                      ].map((extra) => (
                        <button
                          key={extra.key}
                          type="button"
                          onClick={() => updateField(extra.key, !formData[extra.key])}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 transition ${
                            formData[extra.key]
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <Check className={`w-3.5 h-3.5 ${formData[extra.key] ? 'opacity-100' : 'opacity-25'}`} />
                          <span>{extra.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Furnishing Status + Conditional Checklist */}
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-slate-800">Furnishing Status</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => updateField('furnishingStatus', status)}
                          className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                            formData.furnishingStatus === status
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>

                    {formData.furnishingStatus !== 'Unfurnished' && (
                      <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 mt-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-800 block mb-2.5">
                          Included Furnishings & Appliances
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {FURNISHING_ITEMS.map((item) => {
                            const checked = formData.furnishingItems.includes(item);
                            return (
                              <label
                                key={item}
                                className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition ${
                                  checked
                                    ? 'bg-white border-indigo-300 text-indigo-950 shadow-xs'
                                    : 'bg-white/60 border-slate-200 text-slate-600'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleArrayItem('furnishingItems', item)}
                                  className="rounded text-indigo-600"
                                />
                                <span>{item}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Age, Possession, Facing & View */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Age of Construction</label>
                      <select
                        value={formData.propertyAge}
                        onChange={(e) => updateField('propertyAge', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                      >
                        {['0–1 yr', '1–5 yrs', '5–10 yrs', '10+ yrs'].map((age) => (
                          <option key={age} value={age}>
                            {age}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Possession Status</label>
                      <select
                        value={formData.possessionStatus}
                        onChange={(e) => updateField('possessionStatus', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                      >
                        <option value="Ready to Move">Ready to Move</option>
                        <option value="Under Construction">Under Construction</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">Available From</label>
                      <input
                        type="date"
                        value={formData.availableFrom}
                        onChange={(e) => updateField('availableFrom', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-indigo-600" /> Main Entrance Facing
                      </label>
                      <select
                        value={formData.entranceFacing}
                        onChange={(e) => updateField('entranceFacing', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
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
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Overlooking / Balcony View
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {OVERLOOKING_OPTIONS.map((view) => {
                          const selected = formData.overlooking.includes(view);
                          return (
                            <button
                              key={view}
                              type="button"
                              onClick={() => toggleArrayItem('overlooking', view)}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                                selected
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {view}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Parking & EV */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
                    <span className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Car className="w-4 h-4 text-indigo-600" /> Parking & EV Infrastructure
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs text-slate-600 mb-1">Covered Car Slots</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.coveredCarParking}
                          onChange={(e) => updateField('coveredCarParking', Number(e.target.value))}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-600 mb-1">Covered Bike Slots</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.coveredBikeParking}
                          onChange={(e) => updateField('coveredBikeParking', Number(e.target.value))}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-600 mb-1">Open Parking Slots</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.openParking}
                          onChange={(e) => updateField('openParking', Number(e.target.value))}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.evCharging}
                        onChange={(e) => updateField('evCharging', e.target.checked)}
                        className="w-4 h-4 rounded text-emerald-600"
                      />
                      <span className="text-sm font-medium text-slate-800">
                        Dedicated EV Charging Point Available in Parking Slot
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 4: PRICING & FINANCIAL TERMS (CONDITIONAL: SALE VS RENT)
              ====================================================================== */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  {formData.listingType === 'For Sale' ? (
                    <>
                      {/* SALE PRICING */}
                      <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
                          <div>
                            <label className="block text-sm font-bold text-slate-800 mb-1.5">
                              Expected Sale Price (₹) *
                            </label>
                            <input
                              type="number"
                              value={formData.expectedPrice}
                              onChange={(e) => updateField('expectedPrice', e.target.value)}
                              className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-bold ${
                                stepErrors.expectedPrice ? 'border-rose-400' : 'border-slate-300'
                              }`}
                            />
                            <span className="text-xs font-semibold text-indigo-700 mt-1 block">
                              Formatted: {formatCurrency(formData.expectedPrice)}
                            </span>
                            {stepErrors.expectedPrice && (
                              <p className="text-xs text-rose-600 mt-1">{stepErrors.expectedPrice}</p>
                            )}
                          </div>

                          <div className="bg-white p-4 rounded-xl border border-indigo-100 flex items-center justify-between">
                            <div>
                              <span className="text-xs text-slate-500 block">Auto-Calculated Rate</span>
                              <span className="text-lg font-extrabold text-slate-900">
                                ₹{pricePerSqFt.toLocaleString('en-IN')} <span className="text-xs font-normal">/ sq. ft.</span>
                              </span>
                            </div>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={formData.priceNegotiable}
                                onChange={(e) => updateField('priceNegotiable', e.target.checked)}
                                className="w-4 h-4 rounded text-indigo-600"
                              />
                              <span className="text-xs font-semibold text-slate-700">Price Negotiable</span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Additional Charges */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                            Society Maintenance Charges (₹)
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="number"
                              value={formData.maintenanceAmount}
                              onChange={(e) => updateField('maintenanceAmount', e.target.value)}
                              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                            />
                            <select
                              value={formData.maintenanceFrequency}
                              onChange={(e) => updateField('maintenanceFrequency', e.target.value)}
                              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                            >
                              <option value="Monthly">Monthly</option>
                              <option value="Annual">Annual</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Ownership Type</label>
                          <select
                            value={formData.ownershipType}
                            onChange={(e) => updateField('ownershipType', e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                          >
                            {['Freehold', 'Leasehold', 'Co-operative Society', 'Power of Attorney'].map((own) => (
                              <option key={own} value={own}>
                                {own}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4">
                        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.clubMembershipIncluded}
                            onChange={(e) => updateField('clubMembershipIncluded', e.target.checked)}
                            className="rounded text-indigo-600"
                          />
                          <span>Club Membership Included in Price</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.parkingChargesIncluded}
                            onChange={(e) => updateField('parkingChargesIncluded', e.target.checked)}
                            className="rounded text-indigo-600"
                          />
                          <span>Covered Parking Included in Price</span>
                        </label>
                      </div>

                      {/* Approved Home Loan Banks */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-2">
                          Pre-Approved Home Loan Banks
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {BANK_OPTIONS.map((bank) => {
                            const active = formData.approvedBanks.includes(bank);
                            return (
                              <button
                                key={bank}
                                type="button"
                                onClick={() => toggleArrayItem('approvedBanks', bank)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                                  active
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                }`}
                              >
                                {bank}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* RENT / LEASE / PG PRICING */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-bold text-slate-800 mb-1.5">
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
                            className={`w-full rounded-xl border px-4 py-3 text-base font-bold ${
                              stepErrors.monthlyRent ? 'border-rose-400' : 'border-slate-300'
                            }`}
                          />
                          {stepErrors.monthlyRent && (
                            <p className="text-xs text-rose-600 mt-1">{stepErrors.monthlyRent}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-slate-800 mb-1.5">
                            Maintenance Charges
                          </label>
                          <div className="flex gap-2">
                            <select
                              value={formData.rentMaintenanceType}
                              onChange={(e) => updateField('rentMaintenanceType', e.target.value)}
                              className="rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-medium"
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
                                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-3 text-sm"
                              />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Security Deposit Auto-Sync */}
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">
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
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-white text-slate-700 border-slate-200'
                                }`}
                              >
                                {m}M
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Total Security Deposit Amount (₹)
                          </label>
                          <input
                            type="number"
                            value={formData.securityDepositAmount}
                            onChange={(e) => updateField('securityDepositAmount', e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold"
                          />
                        </div>
                      </div>

                      {/* Lock-in & Notice Period */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Lock-in Period (Months)
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={formData.lockInMonths}
                            onChange={(e) => updateField('lockInMonths', e.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Notice Period (Months)
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={formData.noticePeriodMonths}
                            onChange={(e) => updateField('noticePeriodMonths', e.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                      </div>

                      {/* Preferred Tenants */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-2">Preferred Tenants</label>
                        <div className="flex flex-wrap gap-2.5">
                          {['Family', 'Bachelors (Male)', 'Bachelors (Female)', 'Company Lease', 'Anyone'].map(
                            (tenant) => {
                              const active = formData.preferredTenants.includes(tenant);
                              return (
                                <button
                                  key={tenant}
                                  type="button"
                                  onClick={() => toggleArrayItem('preferredTenants', tenant)}
                                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                                    active
                                      ? 'bg-indigo-600 text-white border-indigo-600'
                                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                  }`}
                                >
                                  {tenant}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* =====================================================================
                  STEP 5: STANDARD AMENITIES & SOCIETY FEATURES
              ====================================================================== */}
              {currentStep === 5 && (
                <div className="space-y-7">
                  {/* Utilities & Backup */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      Utilities & Power Backup
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-2">
                          Power Backup (Boosts WFH Score)
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {['None', 'Partial', '100% Full'].map((pb) => (
                            <button
                              key={pb}
                              type="button"
                              onClick={() => updateField('powerBackup', pb)}
                              className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
                                formData.powerBackup === pb
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              {pb}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-800 mb-2">Water Supply Source</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['Municipal', 'Borewell', 'Both'].map((ws) => (
                            <button
                              key={ws}
                              type="button"
                              onClick={() => updateField('waterSupply', ws)}
                              className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
                                formData.waterSupply === ws
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              {ws}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.pipedGas}
                        onChange={(e) => updateField('pipedGas', e.target.checked)}
                        className="w-4 h-4 rounded text-indigo-600"
                      />
                      <span className="text-sm font-semibold text-slate-800">
                        Piped Gas Connection (MNGL / IGL / Adani) Installed
                      </span>
                    </label>
                  </div>

                  {/* Security & Access */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-emerald-600" /> Security & Access Control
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
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${checked ? 'text-emerald-600' : 'text-slate-300'}`}
                            />
                            <span>{sec}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lifestyle & Recreation */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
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
                                ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${checked ? 'text-indigo-600' : 'text-slate-300'}`}
                            />
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 6: UNIQUE & HIGH-CONVERTING FIELDS (DIFFERENTIATORS)
              ====================================================================== */}
              {currentStep === 6 && (
                <div className="space-y-8">
                  {/* 1. Work-From-Home Readiness Score Card */}
                  <div className="bg-gradient-to-br from-indigo-50 via-white to-emerald-50/60 border border-indigo-200/80 rounded-2xl p-5 sm:p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-full">
                          <Wifi className="w-3.5 h-3.5" /> Unique Differentiator #1
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mt-1.5">
                          Work-From-Home (WFH) Readiness Profile
                        </h3>
                      </div>

                      <div className="bg-slate-900 text-white px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-sm">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            Live WFH Score
                          </span>
                          <span className="text-xl font-extrabold text-emerald-400">{wfhScore}/100</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">
                        Pre-installed Fiber Broadband Providers in Building
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {FIBER_PROVIDERS.map((isp) => {
                          const selected = formData.fiberProviders.includes(isp);
                          return (
                            <button
                              key={isp}
                              type="button"
                              onClick={() => toggleArrayItem('fiberProviders', isp)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                                selected
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {isp}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Mobile Network Signal Strength Inside Flat
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {['Poor', 'Average', 'Strong'].map((sig) => (
                            <button
                              key={sig}
                              type="button"
                              onClick={() => updateField('mobileSignal', sig)}
                              className={`py-2 rounded-xl text-xs font-semibold border ${
                                formData.mobileSignal === sig
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              {sig}
                            </button>
                          ))}
                        </div>
                      </div>

                      <label className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.dedicatedWorkNook}
                          onChange={(e) => updateField('dedicatedWorkNook', e.target.checked)}
                          className="w-4 h-4 rounded text-indigo-600"
                        />
                        <span className="text-xs font-semibold text-slate-800">
                          Dedicated Quiet Work Nook / Ergonomic Study Desk Space
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* 2. Sunlight, Ventilation & Noise Profile */}
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Sun className="w-4 h-4 text-amber-500" />
                      Sunlight, Ventilation & Acoustic Profile
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Direct Sunlight Hours</label>
                        <select
                          value={formData.sunlightHours}
                          onChange={(e) => updateField('sunlightHours', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['Morning Sun', 'Afternoon Sun', 'All-Day Natural Light', 'Minimal'].map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                          Cross-Ventilation Rating
                        </label>
                        <select
                          value={formData.crossVentilation}
                          onChange={(e) => updateField('crossVentilation', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['High', 'Moderate', 'Low'].map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Ambient Noise Level</label>
                        <select
                          value={formData.ambientNoise}
                          onChange={(e) => updateField('ambientNoise', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['Quiet Residential', 'Moderate Traffic', 'Lively Main Road'].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* 3. Pet & Lifestyle Rules */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <PawPrint className="w-4 h-4 text-indigo-600" />
                      Pet & Lifestyle Transparency
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Pet-Friendly Policy</label>
                        <select
                          value={formData.petPolicy}
                          onChange={(e) => updateField('petPolicy', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['Dogs & Cats Allowed', 'Small Pets Only', 'No Pets'].map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Dietary Preference</label>
                        <select
                          value={formData.dietaryPreference}
                          onChange={(e) => updateField('dietaryPreference', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['No Restriction', 'Vegetarian Only'].map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                          Visitor / Lifestyle Policy
                        </label>
                        <select
                          value={formData.lifestyleRules}
                          onChange={(e) => updateField('lifestyleRules', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        >
                          {['No Restrictions', 'Society Rules Apply', 'Custom Note'].map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* 4. Utility & Running Cost Transparency */}
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      Utility & Running Cost Transparency
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Avg. Summer Electricity (₹/mo)
                        </label>
                        <input
                          type="number"
                          value={formData.summerElectricityBill}
                          onChange={(e) => updateField('summerElectricityBill', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Avg. Winter Electricity (₹/mo)
                        </label>
                        <input
                          type="number"
                          value={formData.winterElectricityBill}
                          onChange={(e) => updateField('winterElectricityBill', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Avg. Water & Gas Bill (₹/mo)
                        </label>
                        <input
                          type="number"
                          value={formData.monthlyWaterGasBill}
                          onChange={(e) => updateField('monthlyWaterGasBill', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                      <div className="sm:col-span-3">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Recent Renovations / Upgrades Done
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Waterproofing and bathroom fittings replaced"
                          value={formData.recentRenovations}
                          onChange={(e) => updateField('recentRenovations', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Upgrade Year</label>
                        <select
                          value={formData.renovationYear}
                          onChange={(e) => updateField('renovationYear', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                        >
                          {['2026', '2025', '2024', '2023', '2022', 'Earlier'].map((yr) => (
                            <option key={yr} value={yr}>
                              {yr}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* 5. Neighborhood Micro-Insights ("Why I Love Living Here") */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-rose-500" />
                      Neighborhood Micro-Insights (“Why I Love Living Here”)
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { key: 'walkMetroMins', label: 'Metro / Transit', icon: Train },
                        { key: 'walkGroceryMins', label: 'Grocery Store', icon: ShoppingBag },
                        { key: 'walkParkMins', label: 'Public Park', icon: Trees },
                        { key: 'walkHospitalMins', label: 'Hospital / Clinic', icon: Stethoscope },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div key={item.key} className="p-3 rounded-xl border border-slate-200 bg-white">
                            <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5 mb-1.5">
                              <Icon className="w-3.5 h-3.5 text-indigo-600" /> {item.label}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                min="1"
                                value={formData[item.key]}
                                onChange={(e) => updateField(item.key, e.target.value)}
                                className="w-16 rounded-lg border border-slate-300 px-2.5 py-1 text-sm font-bold"
                              />
                              <span className="text-xs text-slate-500">mins walk</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Owner’s Personal Note — What is the best thing about this home or its neighbors?
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share honest daily-life highlights that only an owner knows..."
                        value={formData.ownerPersonalNote}
                        onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
                        className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* =====================================================================
                  STEP 7: MEDIA & VERIFICATION UPLOADS
              ====================================================================== */}
              {currentStep === 7 && (
                <div className="space-y-8">
                  {/* Categorized Photo Uploader */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">Categorized Property Photos</h3>
                        <p className="text-xs text-slate-500">
                          Tagged photos increase buyer trust and reduce repetitive phone inquiries.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleLoadSamplePhotos}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold border border-indigo-200 transition"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Auto-Fill Sample Photos (Demo)
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {PHOTO_CATEGORIES.map((cat) => {
                        const uploaded = formData.photos[cat.key];
                        return (
                          <div
                            key={cat.key}
                            className="group relative rounded-2xl border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50/70 overflow-hidden transition"
                          >
                            {uploaded ? (
                              <div className="relative h-40">
                                <img
                                  src={uploaded.url}
                                  alt={cat.label}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-between p-3">
                                  <div className="flex justify-between items-center">
                                    <span className="px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs font-semibold">
                                      {cat.label}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const copy = { ...formData.photos };
                                        delete copy[cat.key];
                                        updateField('photos', copy);
                                      }}
                                      className="p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700"
                                      title="Remove photo"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <span className="text-[11px] text-emerald-300 font-medium truncate">
                                    ✓ {uploaded.name}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <label className="h-40 flex flex-col items-center justify-center p-4 text-center cursor-pointer">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-slate-200 flex items-center justify-center text-indigo-600 mb-2 group-hover:scale-105 transition">
                                  <Upload className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold text-slate-800">{cat.label}</span>
                                <span className="text-[11px] text-slate-400 mt-0.5">Click to upload JPG/PNG</span>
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

                  {/* Video Walkthrough / 360 Virtual Tour */}
                  <div className="pt-4 border-t border-slate-100">
                    <label className="block text-sm font-bold text-slate-800 mb-1.5 flex items-center gap-2">
                      <Video className="w-4 h-4 text-indigo-600" />
                      Video Walkthrough / 360° Virtual Tour Link (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://youtube.com/watch?v=... or Matterport 3D link"
                      value={formData.videoTourUrl}
                      onChange={(e) => updateField('videoTourUrl', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                    />
                  </div>

                  {/* Optional Trust Badge Upload */}
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          Unlock “Verified Owner” Trust Badge (Optional)
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          Upload a recent Electricity Bill, Property Tax Receipt, or Index II. Kept 100% private and never shared publicly—used strictly to award the Verified Owner badge.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Document Type</label>
                        <select
                          value={formData.verificationDocType}
                          onChange={(e) => updateField('verificationDocType', e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                        >
                          <option value="Electricity Bill">Latest Electricity Bill</option>
                          <option value="Property Tax Receipt">Property Tax Receipt</option>
                          <option value="Index II / Sale Deed">Index II / Registered Deed</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Upload Private Proof</label>
                        <label className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-emerald-300 bg-white cursor-pointer hover:bg-emerald-50/50 transition">
                          <span className="text-xs font-semibold text-slate-700 truncate">
                            {formData.verificationDocName || 'Choose PDF / Image...'}
                          </span>
                          <span className="text-xs font-bold text-emerald-700 ml-2 shrink-0">Browse</span>
                          <input
                            type="file"
                            accept=".pdf,image/*"
                            onChange={(e) => handleVerificationDocUpload(e.target.files?.[0])}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    {formData.isOwnerVerifiedBadge && (
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verified Owner Badge Unlocked!</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* WIZARD FOOTER NAVIGATION */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-3">
                  {currentStep < 7 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 shadow-sm transition"
                    >
                      <span>Save & Continue</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinalSubmit}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-md transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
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
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
}

// ============================================================================
// LIVE LISTING PREVIEW MODAL COMPONENT (BUYER / TENANT VIEW)
// ============================================================================
function LivePreviewModal({ formData, wfhScore, pricePerSqFt, onClose }) {
  const firstPhoto =
    Object.values(formData.photos)[0]?.url ||
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';

  const configLabel =
    formData.configuration === 'Custom' ? formData.customConfig || 'Custom' : formData.configuration;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Modal Top Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Eye className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-bold">Live Buyer / Tenant Listing Preview</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Preview Content */}
        <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Hero Image + Overlay Badges */}
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-slate-200">
            <img src={firstPhoto} alt="Property Cover" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold shadow">
                {formData.listingType}
              </span>
              {formData.isOwnerVerifiedBadge && (
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Owner
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-slate-900/90 text-emerald-300 border border-emerald-400/30 text-xs font-bold shadow flex items-center gap-1">
                <Wifi className="w-3.5 h-3.5" /> WFH Score: {wfhScore}/100
              </span>
            </div>

            {/* Bottom Title & Price */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 text-white">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold">
                  {configLabel} {formData.propertySubType} in {formData.projectName || 'Your Society'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-300" />
                  {formData.locality || 'Locality'}, {formData.city} • Floor {formData.floorNumber} of{' '}
                  {formData.totalFloors}
                </p>
              </div>

              <div className="bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-2xl text-right">
                <span className="text-xl sm:text-2xl font-extrabold block leading-none">
                  {formData.listingType === 'For Sale'
                    ? formatCurrency(formData.expectedPrice)
                    : `${formatCurrency(formData.monthlyRent)}/mo`}
                </span>
                <span className="text-[11px] text-slate-200 mt-1 block">
                  {formData.listingType === 'For Sale'
                    ? `₹${pricePerSqFt.toLocaleString('en-IN')}/sq.ft • ${
                        formData.priceNegotiable ? 'Negotiable' : 'Fixed'
                      }`
                    : `Deposit: ${formatCurrency(formData.securityDepositAmount)}`}
                </span>
              </div>
            </div>
          </div>

          {/* Key Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-xs text-slate-500 block">Carpet Area</span>
              <span className="font-bold text-slate-900">
                {formData.carpetArea} {formData.areaUnit}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-xs text-slate-500 block">Furnishing</span>
              <span className="font-bold text-slate-900">{formData.furnishingStatus}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-xs text-slate-500 block">Facing & Light</span>
              <span className="font-bold text-slate-900">
                {formData.entranceFacing} • {formData.sunlightHours}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-xs text-slate-500 block">Parking</span>
              <span className="font-bold text-slate-900">
                {formData.coveredCarParking} Car {formData.evCharging ? '(EV Ready)' : ''}
              </span>
            </div>
          </div>

          {/* Unique High-Converting Insights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* WFH & Lifestyle Badges */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-5 space-y-3">
              <h4 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-600" />
                Verified Home Livability & WFH Specs
              </h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-indigo-100 font-semibold text-slate-800">
                  📡 ISP: {formData.fiberProviders.join(', ') || 'Standard'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-indigo-100 font-semibold text-slate-800">
                  📶 Signal: {formData.mobileSignal}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-indigo-100 font-semibold text-slate-800">
                  🔇 {formData.ambientNoise}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-indigo-100 font-semibold text-slate-800">
                  🐾 {formData.petPolicy}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-indigo-100 font-semibold text-slate-800">
                  ⚡ Est. Power: ₹{formData.winterElectricityBill}–₹{formData.summerElectricityBill}/mo
                </span>
              </div>
            </div>

            {/* Neighborhood Micro-Insights */}
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 space-y-3">
              <h4 className="text-sm font-bold text-emerald-950 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500" />
                Why I Love Living Here (Owner Note)
              </h4>
              <p className="text-xs text-slate-700 italic leading-relaxed">
                “{formData.ownerPersonalNote || 'Peaceful neighborhood with great connectivity.'}”
              </p>
              <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-emerald-900 pt-1">
                <span>🚇 Metro: {formData.walkMetroMins}m walk</span>
                <span>🛒 Grocery: {formData.walkGroceryMins}m walk</span>
                <span>🌳 Park: {formData.walkParkMins}m walk</span>
              </div>
            </div>
          </div>

          {/* Owner Contact Footer */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-400 block">Direct Owner Contact ({formData.ownershipAuthority})</span>
              <span className="font-bold text-base">
                {formData.ownerName || 'Property Owner'} • Best time: {formData.contactStartHour} –{' '}
                {formData.contactEndHour}
              </span>
            </div>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs sm:text-sm transition"
            >
              Back to Form Editor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}