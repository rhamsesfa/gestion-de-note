import React, {useState, useRef} from 'react';
import '../../assets/styles/init.scss';
import { Link } from "react-router-dom";
import { ReactComponent as Disconect } from "../../assets/img/SVG/disconnect.svg";
import Form from 'react-bootstrap/Form';
import upload from '../../assets/img/SVG/upload.svg';
import { ReactComponent as Next } from '../../assets/img/SVG/next.svg';
import { ReactComponent as Prev } from '../../assets/img/SVG/prev.svg';

function Init() {
    //etat
    const [dnone, setDnone] = useState(true);
    const [page, setPage] = useState(1);
    const [previewImage, setPreviewImage] = useState(null);
    const fileInputRef = useRef(null);

    //comportement : la pagination ne doit se faire que si l'etape precedente est complete
    const handlePagination = (e)=>{
        e.preventDefault();
        //gestion du defilement
        setDnone(!dnone);
        //gestion de la numerotation
        if (dnone) {
            setPage(2);
        }else setPage(1);
    }
    //gestion de l'image uploadé
    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                setPreviewImage(e.target.result);
            };
            
            reader.readAsDataURL(file);
        }
    };

    //rendu : affichage
  return (
    <div className='init'>
      <div className='init-left'>
        <div className='init-left-footer'>
            <Link className='init-left-footer-link' to="/login">
                <Disconect className='init-left-footer-link-icon'/>
                <span>Se deconnecter</span>
            </Link>
            <span className='init-left-footer-separator'></span>
            <span className='init-left-footer-copyright'>Copyright INPTIC 2025</span>
        </div>
      </div> 
      <Form className='init-right'>
            <h1>INITIALISATION DU SYSTEME</h1>
            <div className={!dnone?'d-none':'init-right-subtitle init-right-step-1'}>
                <span className='init-right-subtitle-tiret'></span>
                <span className='init-right-subtitle-text'>INFORMATION GENERALE</span>
                <span className='init-right-subtitle-tiret'></span>
            </div>
            <div className={!dnone?'d-none':'init-right-form init-right-step-1'}>
                <div className='init-right-form-div init-right-form-div-1'>
                            <div className='customU3'>
                                <label htmlFor='file'>
                                    <span className='init-right-form-div-span'>Téléverser votre logo</span>
                                    <div className='init-right-form-preview'>
                                        <img 
                                            className={previewImage ? 'init-right-form-preview-img-2' : 'd-none'}
                                            src={previewImage || ''} 
                                            alt="previsualisation de l'image televersé"
                                        />
                                        <img 
                                            className={previewImage ? 'd-none' : 'init-right-form-preview-img-1'}
                                            src={upload} 
                                            alt='icone de televersement'
                                        />
                                    </div>
                                </label>
                                <input 
                                    id='file'
                                    ref={fileInputRef}
                                    className='init-right-form-preview-input d-none' 
                                    type='file'
                                    accept='image/*'
                                    onChange={handleImageUpload}
                                />
                            </div>
                </div>
                <div className='init-right-form-div'>
                    <input className='init-right-form-input' type='text' placeholder='Veuillez saisir le nom de votre établissement'/>
                </div>
                <div className='init-right-form-div'>
                    <input className='init-right-form-input' type='text' placeholder='Veuillez saisir le sigle de votre établissement'/>
                </div>
                <div className='init-right-form-div'>
                    {/* <div className='customU'>
                        <Form.Check // prettier-ignore
                            type="switch"
                            id="custom-switch"
                        />
                        <span>J'accepte les CGU</span>
                    </div> */}
                    <div className='customU'>
                        <span className='init-right-form-div-span'>Type d'établissement</span>
                    </div>
                    <div className='customU customU-1'>
                        <Form.Check
                            inline
                            label="Supérieur"
                            name="group1"
                            type="radio"
                            id="inline-radio-1"
                        />
                        <Form.Check
                            inline
                            label="Secondaire"
                            name="group1"
                            type="radio"
                            id="inline-radio-2"
                        />
                        <Form.Check
                            inline
                            label="Centre de formation"
                            name="group1"
                            type="radio"
                            id="inline-radio-3"
                        />
                    </div>
                </div>
                <div className='init-right-form-div'>
                    <div className='customU1'>
                        <button  className='customU1-button' onClick={handlePagination}>
                            <span>Suivant</span>
                            <Next className='customU1-button-next'/>
                        </button>
                    </div>
                </div>
            </div>

            <div className={dnone?'d-none':'init-right-subtitle init-right-step-2'}>
                <span className='init-right-subtitle-tiret'></span>
                <span className='init-right-subtitle-text'>COORDONNÉES</span>
                <span className='init-right-subtitle-tiret'></span>
            </div>
            <div className={dnone?'d-none':'init-right-form init-right-step-2'}>
                <div className='init-right-form-div'>
                    <input className='init-right-form-input' type='text' placeholder="Veuillez saisir l'adresse complète"/>
                </div>
                <div className='init-right-form-div'>
                    <input className='init-right-form-input' type='text' placeholder="Veuillez saisir l'adresse mail"/>
                </div>
                <div className='init-right-form-div'>
                    <input className='init-right-form-input' type='text' placeholder="Veuillez saisir le numero de téléphone"/>
                </div>
                <div className='init-right-form-div'>
                    <input className='init-right-form-input' type='text' placeholder="Veuillez saisir l'URL du site web de l'établissement"/>
                </div>
                <div className='init-right-form-div'>
                    <textarea className='init-right-form-textarea' type='text' placeholder="Faites une brève description de l'établissement"/>
                </div>
                <div className='init-right-form-div'>
                    <div className='customU1 customU1-1'>
                        <button  className='customU1-button' onClick={handlePagination}>
                            <Prev className='customU1-button-prev'/>
                            <span>Précédent</span>
                        </button>
                        <button  className='customU1-button customU1-button-1'>
                            <span>Valider</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className='init-right-form-div'>
                <div className='customU2'>
                    <span className='customU2-tiret'></span>
                    <span className='customU2-text'>{page}/2</span>
                    <span className='customU2-tiret'></span>
                </div>
            </div>
      </Form> 
    </div>
  )
}

export default Init