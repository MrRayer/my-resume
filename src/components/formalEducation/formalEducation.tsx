import { useLanguagePack } from '../../languages/languageLoader';

export default function FormalEducation() {
    const lang = useLanguagePack();
    return (
        <div className="container-fluid d-flex justify-content-center align-items-start mt-5">
            <div 
                className="bg-warning text-dark w-100 rounded-4 p-5"
                style={{ height: "75vh", maxWidth: "90vw" }}
            >
                <h1 className="fw-bold">
                    {lang.formalEducationTitle || 'Wrong language file'}
                </h1>
            </div>
        </div>
    );
}