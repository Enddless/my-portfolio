import './Skills.scss';

interface Skill {
  name: string;
}

const skills: Skill[] = [
  { name: 'HTML' },
  { name: 'Angular' },
  { name: 'JavaScript' },
  { name: 'SCSS' },
  { name: 'CSS' },
  { name: 'FSD' },
  { name: 'React' },
  { name: 'Next.js' },
  { name: 'Figma' },
  { name: 'WordPress' },
  { name: 'Git' },
  { name: 'TypeScript' },
  { name: 'REST API' },
  { name: 'Material UI' },
  { name: 'Radix UI' },
  { name: 'Redux' }
];

const Skills = () => {
  return (
    <div className='skills__inner'>
      <ul className='skills__grid'>
        {skills.map(({ name }) => (
          <li className='skills__card' key={name}>
            <span className='skills__badge'>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;

