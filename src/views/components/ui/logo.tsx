import logo from '@views/assets/logo.svg'

export function Logo({ className = "" }: { className?: string }) {
    return (
        <img src={logo} alt="Find a Friend" className={className} />
    )
}