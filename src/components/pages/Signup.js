import React from 'react';
import '../../assets/styles/signup.scss';
import { Link } from "react-router-dom";
import { ReactComponent as IconLogin } from "../../assets/img/SVG/icon-login.svg";
import { ReactComponent as Google } from "../../assets/img/SVG/google.svg";
import Form from 'react-bootstrap/Form';


function Signup() {
  return (
    <div className='signup'>
        <div className='signup-left'>
            <div className='signup-left-footer'>
                <Link className='signup-left-footer-link' to="/login">
                    <IconLogin className='signup-left-footer-link-icon'/>
                    <span>Aller à l'interface de connexion</span>
                </Link>
                <span className='signup-left-footer-separator'></span>
                <span className='signup-left-footer-copyright'>Copyright INPTIC 2025</span>
            </div>

        </div> 
        <div className='signup-right'>
            <h1>INSCRIPTION</h1>
            <Form className='signup-right-form'>
                <div className='signup-right-form-div'>
                    <input className='signup-right-form-input' type='text' placeholder='Veuillez entrer votre nom complet'/>
                </div>
                <div className='signup-right-form-div'>
                    <input className='signup-right-form-input' type='text' placeholder='Veuillez entrer votre adresse mail'/>
                </div>
                <div className='signup-right-form-div'>
                    <input className='signup-right-form-input' type='text' placeholder='Veuillez saisir votre profession'/>
                </div>
                <div className='signup-right-form-div'>
                    <input className='signup-right-form-input' type='text' placeholder='Veuillez créer votre mot de passe'/>
                </div>
                <div className='signup-right-form-div'>
                    <input className='signup-right-form-input' type='text' placeholder='Confirmez votre mot de passe'/>
                </div>
                <div className='signup-right-form-div'>
                    <div className='customU'>
                        <Form.Check // prettier-ignore
                            type="switch"
                            id="custom-switch"
                        />
                        <span>J'accepte les CGU</span>
                    </div>
                </div>
                <div className='signup-right-form-div'>
                    <div className='customU1'>
                        <button  className='customU1-button'>
                            <span>S'inscrire</span>
                        </button>
                    </div>
                </div>
                <div className='signup-right-form-div'>
                    <div className='customU2'>
                        <span className='customU2-tiret'></span>
                        <span className='customU2-text'>ou</span>
                        <span className='customU2-tiret'></span>
                    </div>
                </div>
                <div className='signup-right-form-div'>
                    <button className='button-google'>
                        <Google className='google'/>
                        <span className='button-google-span'>
                            <span>S'inscrire avec google</span>
                        </span>
                    </button>
                </div>
            </Form>
        </div> 
    </div>
  )
}

export default Signup