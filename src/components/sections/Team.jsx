export default function Team() {
  return (
    <section className="py-24 bg-surface animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">Our Knowledgeable Team</h2>
            <p className="text-body-lg text-on-surface-variant mb-6">
              Our team of experienced roofers and technicians are knowledgeable in every facet of water damage and roof repairs. We pride ourselves on having the skills and expertise required to complete every job to the highest of standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-surface-white rounded-lg border border-surface-variant">
                <span className="material-symbols-outlined text-secondary text-3xl mb-4">engineering</span>
                <h4 className="font-bold mb-2">Technical Mastery</h4>
                <p className="text-label-md text-on-surface-variant">Ongoing training in the latest roofing technologies and Texas building codes.</p>
              </div>
              <div className="p-6 bg-surface-white rounded-lg border border-surface-variant">
                <span className="material-symbols-outlined text-secondary text-3xl mb-4">health_and_safety</span>
                <h4 className="font-bold mb-2">Safety First</h4>
                <p className="text-label-md text-on-surface-variant">Rigorous safety protocols for every job site, protecting both our crew and your home.</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-auto object-cover" 
                alt="A team of roofing professionals." 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxbKKP8pZmYXcfHlvtP1PXbbMHC7Rnpt_W6-pwO8f2bCH6GtLwOZx-cDeEXBO2Ndwd2UXeT9YZYTDLmevw0Sq_hvuzLRPGcebNYSDHFkxmJpbhTIUUSLcRoHmLNFsNH3ZPF0Zv5uzBg9PZnj6mYfZUsh0KrnoSxJ3wxCZ7nCmSoxUFGPFSsXNopNeW-q43OGUJRGKyD3n6SQUGXJdEJ4TyyZzhqP5R6SMYb1BsL_mp4ZkqnF5HmnZtyAyo8axQaG0lzKqwRjiWEgrF"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
