interface LogoProps {
    maxHeight: string;
}

export default function Logo({ maxHeight = '2rem' }: LogoProps) {
    return (
        <img
            style={{ maxHeight: maxHeight }}
            src='/taskly_logo.png'
            alt='Taskly logo'
        />
    );
}
