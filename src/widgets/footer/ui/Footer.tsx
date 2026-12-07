import { Logo } from '@/shared/ui';

import './Footer.scss';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer__line' />
      <div className='footer__inner container'>
        <div className='footer__brand'>
          <Logo className='footer__logo' />
        </div>

        <div className='footer__meta'>
          <p className='footer__copyright'>
            © {CURRENT_YEAR} Диана Иващенко. Все права защищены.
          </p>
          <div className='footer__signature'>
            <svg
              className='footer__heart'
              width='20'
              height='20'
              viewBox='0 0 20 20'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'>
              <path
                d='M5.44762 0.0250175C4.04959 0.0250175 2.64483 0.524343 1.57812 1.72284C-0.555209 4.11984 -0.496666 7.81521 1.57812 10.2122L9.99998 20L18.4218 10.2122C20.4968 7.81521 20.5551 4.11984 18.4218 1.72284C16.2886 -0.574281 12.8161 -0.574281 10.6828 1.72284L9.99998 2.52189L9.31713 1.72284C8.25006 0.524343 6.84565 0.0250175 5.44762 0.0250175Z'
                fill='currentColor'
              />
            </svg>

            <span className='footer__tag'>Design &amp; Code</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

