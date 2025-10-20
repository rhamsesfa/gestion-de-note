import React from 'react';
import '../../assets/styles/login.scss';
import { ReactComponent as Google } from "../../assets/img/SVG/google.svg";
import logoInptic from "../../assets/img/logo-inptic.png"
import Form from 'react-bootstrap/Form';

function Login() {
  return (
    <div className='login'>
      <div className='login-left'>
        <div className='login-left-footer'>
            <span className='login-left-footer-separator'></span>
            <span className='login-left-footer-copyright'>Copyright INPTIC 2025</span>
        </div>
      </div> 
      <div className='login-right'>
        <div className='login-right-logo'>
          <img  className='login-right-logo-img' src={logoInptic} alt="logo de lINPTIC"/>
        </div>
        <h1>CONNEXION</h1>
        <Form className='login-right-form'>
            <div className='login-right-form-div'>
                <input className='login-right-form-input' type='text' placeholder='Veuillez saisir votre matricule'/>
            </div>
            <div className='login-right-form-div'>
                <input className='login-right-form-input' type='text' placeholder='Veuillez saisir votre mot de passe'/>
            </div>
            <div className='login-right-form-div'>
                <div className='customU'>
                    <Form.Check // prettier-ignore
                        type="switch"
                        id="custom-switch"
                    />
                    <span>Restez connecter</span>
                </div>
            </div>
            <div className='login-right-form-div'>
                <div className='customU1'>
                    <button  className='customU1-button'>
                        <span>Se connecter</span>
                    </button>
                </div>
            </div>
            <div className='login-right-form-div'>
                <div className='customU2'>
                    <span className='customU2-tiret'></span>
                    <span className='customU2-text'>ou</span>
                    <span className='customU2-tiret'></span>
                </div>
            </div>
            <div className='login-right-form-div'>
                <button className='button-google'>
                    <Google className='google'/>
                    <span className='button-google-span'>
                        <span>Se connecter avec google</span>
                    </span>
                </button>
            </div>
        </Form>
        
      </div> 
    </div>
  )
}

export default Login