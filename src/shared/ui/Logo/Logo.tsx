import './Logo.scss';

interface LogoProps {
  className?: string;
  title?: string;
}

function Logo({ className, title = 'Diana Ivashchenko' }: LogoProps) {
  return (
    <svg
      aria-hidden={title ? undefined : true}
      className={className ? `logo ${className}` : 'logo'}
      role={title ? 'img' : undefined}
      viewBox='0 0 64 64'
      xmlns='http://www.w3.org/2000/svg'
      fill='none'>
      {title ? <title>{title}</title> : null}
      <path
        d='M18 6H46C52.6274 6 58 11.3726 58 18V46C58 52.6274 52.6274 58 46 58H18C11.3726 58 6 52.6274 6 46V18C6 11.3726 11.3726 6 18 6Z'
        strokeWidth='3'
        strokeLinecap='round'
        strokeLinejoin='round'
        stroke='currentColor'
      />
      <path d='M20 20V44Z' fill='currentColor' />
      <path d='M20 20V44' strokeWidth='3' strokeLinecap='round' stroke='currentColor' />
      <path
        d='M20 20C24 20 27 22 29 26C31 30 32 34 32 38C32 42 32 46.5 29 50C25 54 22 55 20 56'
        strokeWidth='3'
        strokeLinecap='round'
        strokeLinejoin='round'
        stroke='currentColor'
      />
      <path d='M37 20V44Z' fill='currentColor' />
      <path d='M37 20V44' strokeWidth='3' strokeLinecap='round' stroke='currentColor' />
      <path d='M35 20H39ZM35 44H39Z' fill='currentColor' />
      <path d='M35 20H39M35 44H39' strokeWidth='3' strokeLinecap='round' stroke='currentColor' />
      <path d='M50 44H44V50H50V44Z' fill='currentColor' />
    </svg>
  );
}

export default Logo;
