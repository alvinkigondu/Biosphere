export interface Project {
    id: string;
    name: string;
    type: 'REDD+' | 'ARR' | 'Soil Carbon' | 'Jurisdictional';
    location: string;
    region: string;
    area: string;
    carbonImpact: string;
    carbonUnit: string;
    status: 'Verified' | 'Pending' | 'Under Review';
    communityImpact: 'High' | 'Medium' | 'Low';
    description: string;
    partners: string[];
    biodiversity: string[];
    communityBenefits: string[];
    certifications: string[];
    coordinates: { lat: number; lng: number };
    image: string;
}

export const projects: Project[] = [
    {
        id: 'kasigau-corridor',
        name: 'Kasigau Corridor REDD+',
        type: 'REDD+',
        location: 'Southeastern Kenya',
        region: 'Tsavo Ecosystem',
        area: '200,000+ hectares',
        carbonImpact: '1.5-1.8 million',
        carbonUnit: 'tCO2e/year avoided',
        status: 'Verified',
        communityImpact: 'High',
        description: 'The world\'s first and longest-standing certified REDD+ project, protecting a crucial wildlife corridor between Tsavo East and West National Parks.',
        partners: ['Wildlife Works', 'Verra'],
        biodiversity: [
            '2,000+ African elephants',
            '50+ mammal species',
            '300+ bird species',
            'IUCN Red List species (cheetahs, lions, wild dogs)',
        ],
        communityBenefits: [
            '100,000+ community members engaged',
            '720+ student bursaries',
            '400+ jobs created',
            'Healthcare and clean water access',
            'Organic clothing factory',
        ],
        certifications: ['VCS', 'CCB Gold'],
        coordinates: { lat: -3.5, lng: 38.5 },
        image: '/images/kasigau.jpg',
    },
    {
        id: 'chyulu-hills',
        name: 'Chyulu Hills REDD+',
        type: 'REDD+',
        location: 'Tsavo-Amboseli Ecosystem',
        region: 'Makueni, Taita-Taveta, Kajiado',
        area: '410,533 hectares',
        carbonImpact: '5.17 million',
        carbonUnit: 'tCO2e avoided',
        status: 'Verified',
        communityImpact: 'High',
        description: 'A multi-partner initiative protecting the volcanic Chyulu Hills, critical for wildlife corridors and water security for Mombasa.',
        partners: [
            'Kenya Forest Service',
            'Kenya Wildlife Service',
            'Maasai Wilderness Conservation Trust',
            'Big Life Foundation',
            'Sheldrick Wildlife Trust',
        ],
        biodiversity: [
            '15 endangered species protected',
            'Eastern Black Rhino',
            'African elephant',
            'Lion, cheetah, lesser kudu',
        ],
        communityBenefits: [
            '220+ wildlife rangers employed',
            'Educational bursaries and school infrastructure',
            'Water security for surrounding communities',
            'Food aid during droughts',
        ],
        certifications: ['VCS', 'CCB'],
        coordinates: { lat: -2.7, lng: 37.9 },
        image: '/images/chyulu.jpg',
    },
    {
        id: 'dakatcha-woodlands',
        name: 'Dakatcha Woodlands',
        type: 'REDD+',
        location: 'Kilifi County',
        region: 'Coastal Kenya',
        area: '241,000 hectares',
        carbonImpact: '15+ million',
        carbonUnit: 'credits over 40 years',
        status: 'Under Review',
        communityImpact: 'High',
        description: 'Protecting the northernmost Miombo woodland in Africa, a Key Biodiversity Area vital for endemic species.',
        partners: ['Eden', 'A Rocha Kenya', 'Nature Kenya'],
        biodiversity: [
            'Sokoke Scops Owl',
            'Clarke\'s Weaver',
            'Golden-rumped Elephant Shrew',
            'Key Biodiversity Area',
        ],
        communityBenefits: [
            'Tree nursery management training',
            'Beekeeping programs',
            'Conservation agriculture',
            'Ecotourism opportunities',
        ],
        certifications: ['VCS (pending)'],
        coordinates: { lat: -3.2, lng: 39.8 },
        image: '/images/dakatcha.jpg',
    },
    {
        id: 'northern-rangelands',
        name: 'Northern Rangelands Trust',
        type: 'Soil Carbon',
        location: 'Northern Kenya',
        region: '22 Community Conservancies',
        area: '2 million hectares',
        carbonImpact: '50 million',
        carbonUnit: 'tCO2 over 30 years',
        status: 'Verified',
        communityImpact: 'High',
        description: 'The world\'s largest soil carbon removal project, implementing rotational grazing across community conservancies.',
        partners: ['NRT', 'The Nature Conservancy', 'USAID'],
        biodiversity: [
            'Savanna ecosystem restoration',
            'Wildlife corridor protection',
            'Grassland rehabilitation',
        ],
        communityBenefits: [
            'USD 14.6 million in first-year sales',
            'USD 324,000 per conservancy',
            'Education and water access funding',
            'Community-led governance',
        ],
        certifications: ['VCS', 'CCB Triple Gold'],
        coordinates: { lat: 1.5, lng: 37.5 },
        image: '/images/nrt.jpg',
    },
    {
        id: 'suni-smart-energy',
        name: 'Suni Smart Energy',
        type: 'Jurisdictional',
        location: 'National Scope',
        region: 'Kenya',
        area: 'National Program',
        carbonImpact: '15 billion trees',
        carbonUnit: 'carbon monetization',
        status: 'Pending',
        communityImpact: 'High',
        description: 'Public-private partnership with the State Department for Environment & Forestry to develop jurisdictional carbon credits from national reforestation.',
        partners: [
            'State Department for Environment',
            'Ministry of Environment',
        ],
        biodiversity: [
            'National reforestation initiative',
            'Ecosystem restoration',
            'Climate resilience',
        ],
        communityBenefits: [
            'USD 27 million PPP investment',
            'Private capital mobilization',
            'National Carbon Registry support',
            'Kenya as carbon trading hub',
        ],
        certifications: ['National Standards (developing)'],
        coordinates: { lat: 0.0, lng: 37.9 },
        image: '/images/suni.jpg',
    },
];

export const projectTypes = ['All', 'REDD+', 'ARR', 'Soil Carbon', 'Jurisdictional'] as const;
export const verificationStatuses = ['All', 'Verified', 'Pending', 'Under Review'] as const;
export const impactLevels = ['All', 'High', 'Medium', 'Low'] as const;
