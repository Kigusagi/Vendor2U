// Feature flags for Vendor2U builds
// Pitch Demo branch defaults to true; Judges QR branch sets VITE_ENABLE_PITCH_DEVTOOLS=false
export const ENABLE_PITCH_DEVTOOLS = import.meta.env.VITE_ENABLE_PITCH_DEVTOOLS !== 'false';
