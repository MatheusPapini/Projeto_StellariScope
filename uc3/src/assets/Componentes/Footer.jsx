import { Link } from 'react-router-dom'
import Styles from '../css/Footer.module.css'

function Footer(){

    return(
        <footer>
            <div className={Styles.conteudo}>
                <Link className={Styles.logo} to="/" aria-label="Ir para a página inicial"></Link>
                <div className={Styles.linha}></div>

                <div className={Styles.conteudo1}>
                    <Link className={Styles.info} to="/"> ✦Início </Link>
                    <Link className={Styles.info} to="/Loja"> ✦Produtos </Link>
                    <Link className={Styles.info} to="/Planetario"> ✦Explorar </Link>
                </div>

                <div className={Styles.conteudo2}>
                    <Link className={Styles.info} to="/Sobre"> ✦Sobre nós </Link>
                    <Link className={Styles.info1} to="/Sobre"> ✦Institucional </Link>
                    <Link className={Styles.info1} to="/Sobre"> ✦Nossa equipe </Link>
                </div>
                <div className={Styles.redes}>
                    <a className={Styles.instagram} href="#"></a>
                    <a className={Styles.facebook} href="#"></a>
                    <a className={Styles.twitter} href="#"></a>
                    
                </div>
            </div>
            <div className={Styles.direitos}>
                © 2025 Todos os direitos reservados
            </div>
        </footer>
    )
}

export default Footer