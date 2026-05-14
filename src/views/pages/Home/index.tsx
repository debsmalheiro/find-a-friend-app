import { Button } from "@/views/components/ui/button";
import { Logo } from "@/views/components/ui/logo";
import heroImage from '@/views/assets/main-dogs.svg'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/views/components/ui/select";

export function Home() {
    const items = [
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
        { label: "System", value: "system" },
    ]

    return (
        <main className="bg-[#F15156] p-16 text-white">
            <nav className="mb-20 lg:mb-32">
                <Logo />
            </nav>

            <section className="lg:flex lg:gap-32">
                <h1 className="nunito text-7xl font-extrabold mb-8 lg:mb-0">Leve a felicidade para o seu lar</h1>
                <img src={heroImage} alt="" className="w-full max-w-md" />
            </section>

            <section className="lg:flex lg:justify-between mt-8">
                <p className="lg:flex-1 text-2xl font-semibold">Encontre o animal de estimação ideal para seu estilo de vida!</p>

                <div className="lg:flex-1">
                    <p className="text-2 mb-4">Busque um amigo:</p>

                    <div className="flex gap-2">
                        <Select items={items}>
                            <SelectTrigger className="w-18 h-18">
                                <SelectValue placeholder="Theme" className="text-white" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {items.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <Select items={items}>
                            <SelectTrigger className="w-70 h-18 bg-[#E44449] border-0">
                                <SelectValue placeholder="Theme" className="text-white" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {items.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <Button className="w-auto h-auto opacity-100 bg-[#F4D35E] text-[#0D3B66]">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-6 h-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    )
}