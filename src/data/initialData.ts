import { Artist, Appointment, StudioReview, ClientProfile, ReferenceImage } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_futuristic_atelier_1796941469873.jpg';
export const ARTIST_ELENA_IMG = '/src/assets/images/artist_elena_futuristic_1796941469175.jpg';
export const ARTIST_MARCUS_IMG = '/src/assets/images/artist_marcus_futuristic_1796941469829.jpg';
export const ARTIST_ROWAN_IMG = '/src/assets/images/artist_rowan_futuristic_1796941470188.jpg';
export const INSPO_BOTANICAL_IMG = '/src/assets/images/inspo_cyber_botanical_1796941471243.jpg';
export const INSPO_BLACKWORK_IMG = '/src/assets/images/inspo_sacred_lattice_1796941470609.jpg';
export const INSPO_FLORA_ARCHIVE_IMG = '/src/assets/images/tattoo_inspo_botanical_1792389120369.jpg';
export const INSPO_CELESTIAL_ARCHIVE_IMG = '/src/assets/images/tattoo_inspo_blackwork_1792389120741.jpg';

export const INITIAL_ARTISTS: Artist[] = [
  {
    id: 'artist-elena',
    name: 'Elena Vance',
    title: 'Senior Botanical & Bio-Line Specialist',
    specialty: 'Botanical & Illustrative',
    bio: 'Specializing in precision botanical flora, biomechanical linework, and micro-stippled gradients. Trained in architectural drafting and fine art illustration before founding the studio.',
    hourlyRate: 180,
    depositRequired: 100,
    avatarUrl: ARTIST_ELENA_IMG,
    experienceYears: 9,
    rating: 4.98,
    reviewCount: 142,
    portfolioTags: ['Fine Line', 'Bio-Botanical', 'Single Needle', 'Vector Stippling']
  },
  {
    id: 'artist-marcus',
    name: 'Marcus Thorne',
    title: 'Lead Dark Blackwork & Geometric Architect',
    specialty: 'Dark Blackwork & Geometric',
    bio: 'Pioneer of high-contrast sacred geometry, dense solid-black saturation, and algorithmic mandalas engineered to follow human musculoskeletal planes.',
    hourlyRate: 200,
    depositRequired: 120,
    avatarUrl: ARTIST_MARCUS_IMG,
    experienceYears: 12,
    rating: 4.95,
    reviewCount: 198,
    portfolioTags: ['Blackwork', 'Sacred Lattice', 'Orbitals', 'Sleeve Mapping']
  },
  {
    id: 'artist-rowan',
    name: 'Rowan Jin',
    title: 'Micro-Realism & Neo-Precision Resident',
    specialty: 'Fine-Line & Micro-Realism',
    bio: 'Focused on miniature sculptural portraits, anatomical studies, and high-definition single-pass micro-realism calibrated for long-term clarity.',
    hourlyRate: 190,
    depositRequired: 100,
    avatarUrl: ARTIST_ROWAN_IMG,
    experienceYears: 7,
    rating: 4.96,
    reviewCount: 116,
    portfolioTags: ['Micro-Realism', 'Sculptural Detail', 'Fine Needle', 'Precision Type']
  }
];

export const CURATED_INSPO_LIBRARY: ReferenceImage[] = [
  {
    id: 'inspo-1',
    url: INSPO_BOTANICAL_IMG,
    name: 'Bio-Botanical Iris & Fern Vector Stencil',
    notes: 'Fine botanical anatomy fused with precision orbital vector lines and micro-dotwork.'
  },
  {
    id: 'inspo-2',
    url: INSPO_BLACKWORK_IMG,
    name: 'Isometric Celestial Lattice & Concentric Orbits',
    notes: 'Architectural geometry framing, concentric planetary tracks, razor-sharp dotwork gradients.'
  },
  {
    id: 'inspo-3',
    url: INSPO_FLORA_ARCHIVE_IMG,
    name: 'Alpine Fern & Wild Meadow Rose Stencil Flash',
    notes: 'Crisp single-needle botanical stem lines with organic forearm curvature.'
  },
  {
    id: 'inspo-4',
    url: INSPO_CELESTIAL_ARCHIVE_IMG,
    name: 'Sacred Moon Phases & Symmetrical Blackwork',
    notes: 'High-contrast solid black saturation calibrated for spine or upper back.'
  }
];

export const DEFAULT_CLIENT_PROFILE: ClientProfile = {
  name: 'Alex Rivera',
  email: 'T5v9n2@gmail.com',
  phone: '+1 (555) 382-9014',
  allergiesOrSensitivities: 'Mild latex sensitivity (nitrile gloves required); no known lidocaine allergies',
  healingHistory: 'Heals best with SecondSkin medical adhesive; prone to slight redness in first 24h',
  emergencyContactName: 'Taylor Rivera',
  emergencyContactPhone: '+1 (555) 902-1847',
  notificationPreferences: {
    emailReminders: true,
    smsReminders: true,
    sketchAlerts: true
  }
};

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-001',
    bookingCode: 'INK-8492',
    artistId: 'artist-elena',
    artistName: 'Elena Vance',
    artistAvatar: ARTIST_ELENA_IMG,
    client: DEFAULT_CLIENT_PROFILE,
    date: '2026-10-24',
    timeSlot: '11:00 AM - 2:30 PM',
    tattooDetails: {
      conceptDescription: 'A custom bio-botanical piece combining iris petals, delicate fern leaves, and fine vector arcs contoured along the natural muscle line of the inner forearm.',
      placement: 'Forearm (Inner / Outer)',
      size: 'Medium (4" - 6")',
      style: 'Botanical & Illustrative',
      colorPreference: 'Black & Grey',
      estimatedDurationHours: 3.5,
      referenceImages: [
        {
          id: 'ref-1',
          url: INSPO_BOTANICAL_IMG,
          name: 'Primary Inspo: Bio-Botanical Vector Flash',
          notes: 'Focus on the curved fern spiral and fine orbital arcs for wrist taper.'
        }
      ],
      artistSketches: [
        {
          id: 'sketch-v1',
          url: INSPO_BOTANICAL_IMG,
          title: 'Draft Stencil - Version 1 (Placement Contoured)',
          version: 1,
          uploadedAt: '2026-10-18T14:30:00Z',
          notes: 'Elena: "Here is your initial stencil draft! I calibrated the vector arcs and fern curvature to wrap cleanly around your inner forearm contour."',
          isApproved: false
        }
      ]
    },
    payment: {
      depositAmount: 50,
      drawingFee: 50,
      totalPaid: 100,
      paymentMethod: 'apple_pay',
      transactionId: 'TXN-98410294-APPLE',
      paidAt: '2026-10-17T18:22:00Z',
      receiptNumber: 'REC-2026-8492'
    },
    status: 'sketch_ready_for_review',
    timeline: [
      {
        status: 'consultation_review',
        title: 'Booking & Inspo Received',
        timestamp: 'Oct 17, 2026 · 6:22 PM',
        description: 'Upfront drawing fee & booking deposit processed. Concept brief assigned to Elena Vance.',
        completed: true
      },
      {
        status: 'sketch_in_progress',
        title: 'Drawing & Composition',
        timestamp: 'Oct 18, 2026 · 10:15 AM',
        description: 'Elena is drafting the bespoke bio-botanical composition contoured to forearm anatomical lines.',
        completed: true
      },
      {
        status: 'sketch_ready_for_review',
        title: 'Draft Stencil Ready For Review',
        timestamp: 'Oct 18, 2026 · 2:30 PM',
        description: 'Draft drawing uploaded to your client portal. Please review and provide feedback or confirm approval.',
        completed: true
      },
      {
        status: 'design_approved',
        title: 'Design Approval & Stencil Prep',
        timestamp: 'Pending Client Approval',
        description: 'Once you approve the digital draft, high-resolution thermal stencils will be printed for session day.',
        completed: false
      },
      {
        status: 'session_confirmed',
        title: 'Studio Chair Reserved',
        timestamp: 'Scheduled for Oct 24, 2026 · 11:00 AM',
        description: 'Private studio booth reserved at Atelier Noir. Automated reminder sent 48h and 24h prior.',
        completed: false
      },
      {
        status: 'completed',
        title: 'Ink Session & Aftercare',
        timestamp: 'Post-Session',
        description: 'Aftercare SecondSkin bandage application, care kit provided, and final invoice reconciliation.',
        completed: false
      }
    ],
    reminders: [
      {
        id: 'rem-1',
        type: 'booking_confirmation',
        subject: 'Booking Confirmed: Atelier Noir Tattoo Drawing [INK-8492]',
        sentAt: '2026-10-17T18:22:30Z',
        recipientEmail: 'T5v9n2@gmail.com',
        previewSnippet: 'We have received your concept notes and $100 upfront deposit. Elena Vance has commenced your custom sketch.',
        status: 'sent'
      },
      {
        id: 'rem-2',
        type: 'sketch_ready',
        subject: 'Action Needed: Elena Vance uploaded your tattoo drawing draft [INK-8492]',
        sentAt: '2026-10-18T14:30:15Z',
        recipientEmail: 'T5v9n2@gmail.com',
        previewSnippet: 'Your draft stencil is ready for review in your client dashboard. Inspect line weights and approve or request adjustments.',
        status: 'sent'
      },
      {
        id: 'rem-3',
        type: 'prep_guide_48h',
        subject: '48-Hour Tattoo Prep Guide & Studio Protocols [INK-8492]',
        sentAt: 'Scheduled for Oct 22, 2026 · 11:00 AM',
        recipientEmail: 'T5v9n2@gmail.com',
        previewSnippet: 'How to prepare: Stay deeply hydrated, avoid alcohol or aspirin 24h prior, eat a protein-rich meal 2 hours before your session.',
        status: 'scheduled'
      }
    ],
    createdAt: '2026-10-17T18:22:00Z'
  },
  {
    id: 'apt-002',
    bookingCode: 'INK-3195',
    artistId: 'artist-marcus',
    artistName: 'Marcus Thorne',
    artistAvatar: ARTIST_MARCUS_IMG,
    client: DEFAULT_CLIENT_PROFILE,
    date: '2026-11-05',
    timeSlot: '2:00 PM - 6:00 PM',
    tattooDetails: {
      conceptDescription: 'Isometric geometric spine piece featuring concentric celestial orbits and precision architectural latticework.',
      placement: 'Spine / Upper Back',
      size: 'Large (7" - 10")',
      style: 'Dark Blackwork & Geometric',
      colorPreference: 'Black & Grey',
      estimatedDurationHours: 4.5,
      referenceImages: [
        {
          id: 'ref-2',
          url: INSPO_BLACKWORK_IMG,
          name: 'Concentric Orbits & Isometric Lattice',
          notes: 'Align central orbital axis along vertical vertebrae line.'
        }
      ],
      artistSketches: [
        {
          id: 'sketch-v2',
          url: INSPO_BLACKWORK_IMG,
          title: 'Final Master Stencil - Approved',
          version: 2,
          uploadedAt: '2026-10-15T11:00:00Z',
          notes: 'Marcus: "Orbital proportions calibrated to your upper spine measurements."',
          isApproved: true
        }
      ]
    },
    payment: {
      depositAmount: 60,
      drawingFee: 60,
      totalPaid: 120,
      paymentMethod: 'credit_card',
      transactionId: 'TXN-41920841-VISA',
      paidAt: '2026-10-12T14:10:00Z',
      receiptNumber: 'REC-2026-3195'
    },
    status: 'session_confirmed',
    timeline: [
      {
        status: 'consultation_review',
        title: 'Booking & Inspo Received',
        timestamp: 'Oct 12, 2026 · 2:10 PM',
        description: 'Booking deposit confirmed. Geometry brief assigned to Marcus Thorne.',
        completed: true
      },
      {
        status: 'sketch_in_progress',
        title: 'Drawing & Mathematical Grid',
        timestamp: 'Oct 14, 2026 · 11:00 AM',
        description: 'Marcus constructed the symmetrical orbital lattice to match spinal curvature.',
        completed: true
      },
      {
        status: 'sketch_ready_for_review',
        title: 'Draft Stencil Review',
        timestamp: 'Oct 15, 2026 · 11:00 AM',
        description: 'Client reviewed concentric orbital spacing.',
        completed: true
      },
      {
        status: 'design_approved',
        title: 'Client Approval Received',
        timestamp: 'Oct 15, 2026 · 4:18 PM',
        description: 'Final design locked and formatted for thermal stencil transfer.',
        completed: true
      },
      {
        status: 'session_confirmed',
        title: 'Studio Chair Reserved',
        timestamp: 'Confirmed for Nov 5, 2026 · 2:00 PM',
        description: 'Private studio booth reserved at Atelier Noir.',
        completed: true
      },
      {
        status: 'completed',
        title: 'Ink Session & Aftercare',
        timestamp: 'Pending Session Date',
        description: 'Scheduled for November 5, 2026.',
        completed: false
      }
    ],
    reminders: [
      {
        id: 'rem-201',
        type: 'booking_confirmation',
        subject: 'Booking Confirmed: Atelier Noir Geometric Session [INK-3195]',
        sentAt: '2026-10-12T14:10:30Z',
        recipientEmail: 'T5v9n2@gmail.com',
        previewSnippet: 'Your session with Marcus Thorne is locked for Nov 5, 2026.',
        status: 'sent'
      }
    ],
    createdAt: '2026-10-12T14:10:00Z'
  }
];

export const INITIAL_REVIEWS: StudioReview[] = [
  {
    id: 'rev-01',
    clientName: 'Soren Vance',
    artistId: 'artist-elena',
    artistName: 'Elena Vance',
    rating: 5,
    date: 'October 14, 2026',
    tattooTitle: 'Bio-Botanical Iris & Vector Arcs',
    placement: 'Right Collarbone & Shoulder',
    comment: 'The digital stencil preview gave me total precision before stepping into the studio. Elena refined two vector intersections within hours. The studio architecture and healing protocol were seamless.',
    imageUrl: INSPO_BOTANICAL_IMG,
    verifiedBooking: true
  },
  {
    id: 'rev-02',
    clientName: 'Devon Miller',
    artistId: 'artist-marcus',
    artistName: 'Marcus Thorne',
    rating: 5,
    date: 'October 8, 2026',
    tattooTitle: 'Isometric Lattice & Celestial Orbit',
    placement: 'Full Calf & Shin',
    comment: 'Marcus is an absolute technician. The upfront fee breakdown was transparent, the automated reminders kept me prepared, and the calendar sync dropped straight into my phone. Every concentric line healed razor sharp.',
    imageUrl: INSPO_BLACKWORK_IMG,
    verifiedBooking: true
  },
  {
    id: 'rev-03',
    clientName: 'Claire Beauchamp',
    artistId: 'artist-elena',
    artistName: 'Elena Vance',
    rating: 5,
    date: 'September 28, 2026',
    tattooTitle: 'Micro Fine-Line Fern Sprig',
    placement: 'Inner Forearm',
    comment: 'I uploaded three reference sketches and Elena fused them into a singular design that followed my arm anatomy naturally. Tracking the drawing status and approving the stencil online made the entire booking effortless.',
    imageUrl: INSPO_FLORA_ARCHIVE_IMG,
    verifiedBooking: true
  }
];
