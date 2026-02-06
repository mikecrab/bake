export function Footer() {
    return (
        <footer className="border-t border-[#2C2520]/10 bg-[#2C2520] py-12 px-6 mt-20">
            <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-6">
                <h3 className="font-serif text-xl text-[#F9F5F1]">ARTISAN BAKERY</h3>
                <p className="text-[#F9F5F1]/40 text-xs max-w-md leading-relaxed uppercase tracking-wider">
                    Managed by Antigravity Agents
                </p>

                <div className="h-px w-12 bg-[#F9F5F1]/10 my-4" />

                <p className="text-[#C68E59] text-[10px] max-w-lg leading-relaxed border border-[#C68E59]/20 p-4 rounded-sm bg-[#C68E59]/5">
                    LEGAL REQUIREMENT: This product was produced in a home kitchen not subject to public health inspection that may also process common food allergens.
                </p>

                <p className="text-[#F9F5F1]/20 text-[10px]">
                    &copy; {new Date().getFullYear()} Artisan Bakery. Arlington Heights, IL.
                </p>
            </div>
        </footer>
    );
}
