import english from './english.json';
import spanish from './spanish.json';
import { useLanguage } from '../context/globalsContext';

export function useLanguagePack() {
    const { language } = useLanguage();
    return language === 'es' ? spanish : english;
}