export const THEMES = {
  minimal: { name: 'minimal', label: 'Minimal Luxury' },
  street: { name: 'street', label: 'Modern Streetwear' },
  pastel: { name: 'pastel', label: 'Clean Pastel' }
}

export function getTheme(){
  try{
    const t = JSON.parse(localStorage.getItem('apb_theme') || 'null')
    return t || THEMES.minimal
  }catch(e){ return THEMES.minimal }
}
export function setThemeForPreview(theme){
  localStorage.setItem('apb_theme', JSON.stringify(theme))
}
