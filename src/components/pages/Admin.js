import React from 'react';
import '../../assets/styles/admin.scss';
import { Link, NavLink } from "react-router-dom";
import { ReactComponent as Disconect } from "../../assets/img/SVG/disconnect.svg";

function Admin() {
  return (
    <div className='admin'>
      <div className='admin-left'>
        <div className='admin-left-footer'>
            <Link className='admin-left-footer-link' to="/login">
                <Disconect className='admin-left-footer-link-icon'/>
                <span>Se deconnecter</span>
            </Link>
            <span className='admin-left-footer-separator'></span>
            <span className='admin-left-footer-copyright'>Copyright INPTIC 2025</span>
        </div>
        <div className='admin-left-nav'>
            <NavLink>Tableau de bord</NavLink>
        </div>
      </div> 
      <div className='admin-right'>
      </div> 

    </div>
  )
}

export default Admin