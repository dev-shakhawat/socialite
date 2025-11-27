import Image from 'next/image'

// images
import logoLight from '@/src/assets/images/logo-light.webp'
import HeaderSearch from './search/HeaderSearch'
import Profile from './profile/Profile'

type Props = {}

export default function Header({}: Props) {
  return (
    <header className='flex justify-between bg-[#1e293b] py-3 px-5    '>
        
        {/* logo */}
        <Image src={logoLight} alt='logo'   />

        {/* search */}
        <HeaderSearch/>

        <Profile/>

        
    </header>
  )
}