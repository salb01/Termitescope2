export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN

// Finding code definitions
export const FINDING_CODES = [
  {
    code: '1',
    label: 'Active Subterranean',
    description: 'Active subterranean termite infestation',
    section: '1',
    sectionLabel: 'Section 1 — Subterranean',
    color: '#DC2626',
    lightColor: '#FEE2E2',
  },
  {
    code: '1A',
    label: 'ST Evidence',
    description: 'Subterranean termite evidence (prior damage)',
    section: '1',
    sectionLabel: 'Section 1 — Subterranean',
    color: '#DC2626',
    lightColor: '#FEE2E2',
  },
  {
    code: '2A',
    label: 'Active Drywood',
    description: 'Active drywood termite infestation',
    section: '2',
    sectionLabel: 'Section 2 — Drywood',
    color: '#EA580C',
    lightColor: '#FFEDD5',
  },
  {
    code: '2B',
    label: 'DT Evidence',
    description: 'Drywood termite evidence (prior damage)',
    section: '2',
    sectionLabel: 'Section 2 — Drywood',
    color: '#EA580C',
    lightColor: '#FFEDD5',
  },
  {
    code: '3A',
    label: 'Active Fungus',
    description: 'Active fungus / excessive moisture',
    section: '3',
    sectionLabel: 'Section 3 — Fungus / Moisture',
    color: '#D97706',
    lightColor: '#FEF3C7',
  },
  {
    code: '3B',
    label: 'Fungus Evidence',
    description: 'Fungus / moisture evidence',
    section: '3',
    sectionLabel: 'Section 3 — Fungus / Moisture',
    color: '#D97706',
    lightColor: '#FEF3C7',
  },
  {
    code: '4',
    label: 'Further Inspection',
    description: 'Further inspection recommended',
    section: '4',
    sectionLabel: 'Other',
    color: '#2563EB',
    lightColor: '#DBEAFE',
  },
  {
    code: '5',
    label: 'Inaccessible',
    description: 'Inaccessible area',
    section: '5',
    sectionLabel: 'Other',
    color: '#4B5563',
    lightColor: '#F3F4F6',
  },
  {
    code: 'F1N',
    label: 'Fungus/Moisture',
    description: 'Fungus / moisture finding noted',
    section: 'D',
    sectionLabel: 'Damage Noted',
    color: '#7C3AED',
    lightColor: '#EDE9FE',
  },
  {
    code: 'TDN',
    label: 'Termite Damage',
    description: 'Termite damage noted',
    section: 'D',
    sectionLabel: 'Damage Noted',
    color: '#7C3AED',
    lightColor: '#EDE9FE',
  },
]

export const FINDING_SECTIONS = [
  { key: '1', label: 'SECTION 1', sublabel: 'Subterranean Termites', color: '#DC2626' },
  { key: '2', label: 'SECTION 2', sublabel: 'Drywood Termites',      color: '#EA580C' },
  { key: '3', label: 'SECTION 3', sublabel: 'Fungus / Moisture',     color: '#D97706' },
  { key: '45', label: 'OTHER',   sublabel: 'Inspection Notes',       color: '#2563EB' },
  { key: 'D',  label: 'DAMAGE',  sublabel: 'Damage Notations',       color: '#7C3AED' },
]

export const SECTION_CODE_MAP = {
  '1':  ['1', '1A'],
  '2':  ['2A', '2B'],
  '3':  ['3A', '3B'],
  '45': ['4', '5'],
  'D':  ['F1N', 'TDN'],
}

export const QUICK_LOCATIONS = [
  'Subfloor', 'Attic', 'Crawl Space', 'Foundation',
  'Left Wall', 'Right Wall', 'Front Wall', 'Back Wall',
  'Kitchen', 'Bathroom', 'Master Bedroom', 'Bedroom',
  'Garage', 'Porch', 'Deck', 'Fence',
  'Window Frame', 'Door Frame', 'Eave', 'Fascia',
]

export const STRUCTURE_PRESET_NAMES = [
  'Main Dwelling', 'Garage', 'ADU', 'Shed',
  'Deck', 'Fence', 'Carport', 'Pool House',
]

export const STRUCTURE_COLORS = [
  '#3B82F6', // blue
  '#10B981', // emerald
  '#F59E0B', // amber
  '#EF4444', // red
  '#8B5CF6', // violet
  '#06B6D4', // cyan
  '#F97316', // orange
  '#EC4899', // pink
]
