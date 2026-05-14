import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/JsonLd";


export const metadata: Metadata = {
  title: "Transracial adoption: what families actually need to do",
  description:
    "Not just an acknowledgment of responsibility — specific, practical guidance on hair care, building real community, racial identity work, and what adult transracial adoptees say mattered.",
};


const SLUG = "transracial-adoption";
const TITLE = "Transracial adoption";
const SECTION = "Deeper";

export default function TransracialAdoptionPage() {
  return (
    <article>
      <JsonLd data={articleSchema({ slug: "transracial-adoption", title: "Transracial adoption", description: metadata?.description as string ?? "", section: "Deeper" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://adoptionroadmap.com" }, { name: "Guides", url: "https://adoptionroadmap.com/guides" }, { name: "Transracial adoption", url: "https://adoptionroadmap.com/guides/transracial-adoption" }])} />
      <header className="border-b border-warm-300/40 bg-cream-100 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <nav className="text-sm text-warm-500">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="px-2">/</span>
            <Link href="/guides" className="hover:text-ink">Guides</Link>
          </nav>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-warm-500">Guide</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            Transracial adoption: what families actually need to do
          </h1>
          <p className="mt-5 text-lg text-warm-700">
            Not just an acknowledgment of responsibility. Specific, practical guidance on hair care, building real community, racial identity work, and what adult transracial adoptees say mattered.
          </p>
          <p className="mt-4 text-sm text-warm-500">22 min read · Last updated May 2026</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">

        {/* Intro */}
        <div className="space-y-5 text-lg leading-relaxed text-warm-700">
          <p>
            28% of foster care adoptions in the United States are transracial (AFCARS). Research consistently shows transracial adoptees have broadly comparable psychological adjustment to same-race adoptees. The gap shows up elsewhere: in racial and ethnic identity development, where outcomes are significantly more variable, and where the variability increases with age.
          </p>
          <p>
            Identity importance does not fade as children grow up. It increases. Up to 78% of Korean transracially adopted individuals reported believing they were white or wishing they were white during childhood. Three challenges recur across studies: coping with being visibly different from their family, struggling to develop a positive racial identity, and being unprepared when discrimination happens.
          </p>
          <p>
            This guide is written for families who have already made or seriously committed to this decision. It covers what the research says distinguishes families that did it well from those that did not, and then it covers the specific things to actually do.
          </p>
        </div>

        {/* What separated good outcomes from bad */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">What the research says about outcomes</h2>
        <p className="mt-5 text-warm-700">
          Families with better outcomes shared specific characteristics. They lived in genuinely diverse neighborhoods, not &ldquo;diverse compared to rural.&rdquo; Their child had race-concordant mentors and role models in daily life. They had sustained conversations about race throughout childhood, not just in response to incidents. They had real membership in communities of their child&rsquo;s race, not occasional event attendance. And they were willing to examine and challenge their own racism.
        </p>
        <p className="mt-4 text-warm-700">
          Families with worse outcomes also shared characteristics. The single most consistently documented harmful approach across research is the colorblind framework. Using occasional cultural festivals as a substitute for real community connection is the second most documented problem. Isolation from adoptee communities comes third.
        </p>

        {/* Honest questions */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Questions to ask yourself honestly</h2>
        <p className="mt-5 text-warm-700">
          These are not rhetorical. Your answers determine whether the practical steps below are feasible.
        </p>
        <ul className="mt-6 space-y-4 text-warm-700">
          {[
            "Have you ever had a close friendship with an adult of the race you are considering adopting?",
            "When you imagine being a minority in predominantly Black (or Asian, or Latino) community spaces regularly, what is your honest reaction?",
            "When relatives have made racist comments in your presence, what did you do?",
            "Are you willing to challenge racism in your family at the cost of those relationships?",
            "What will the racial composition be of the adults who are regularly in your child's life?",
          ].map((q, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
              {q}
            </li>
          ))}
        </ul>

        {/* Hair and skin care */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Hair and skin care</h2>
        <p className="mt-5 text-warm-700">
          Black hair is not just a grooming issue. When a Black child&rsquo;s hair is not properly cared for, it signals to other Black people that the child&rsquo;s parents are not connected to Black culture. This affects the child&rsquo;s ability to be accepted in Black community spaces. That is not an abstract harm.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Understanding hair types</h3>
        <p className="mt-4 text-warm-700">
          Hair types 3 through 4C are the range most relevant here. The tighter the coil, the more moisture retention matters. The LOC method (leave-in conditioner, oil, cream) applied in that order is the standard starting point for most natural Black hair. Learn your child&rsquo;s specific hair type early, because product choices differ.
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Hair type</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Characteristics</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Key needs</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["3A / 3B", "Loose to medium curls", "Moisture, frizz control, gentle detangling"],
                ["3C", "Tight curls, high volume", "Deep conditioning, LOC method, protective styles"],
                ["4A", "S-shaped coils, dense", "Frequent moisturizing, low-manipulation styles"],
                ["4B", "Z-shaped pattern, shrinkage", "Heavy moisture, oils, protective styles essential"],
                ["4C", "Tightest coil, most shrinkage", "Maximum moisture retention, daily sealing, gentle handling"],
              ].map(([type, char, needs]) => (
                <tr key={type} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 text-sm font-medium text-ink">{type}</td>
                  <td className="px-4 py-3 text-sm text-warm-700">{char}</td>
                  <td className="px-4 py-3 text-sm text-warm-700">{needs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Where to get actual instruction</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span><strong className="text-ink">Find a Black-owned natural hair salon.</strong> Book a consultation and ask directly if they will teach you. Many will. This relationship matters beyond the haircut.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span><strong className="text-ink">Styles 4 Kidz</strong> is a nonprofit that provides hair care education specifically for transracial adoptive parents.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span><strong className="text-ink">Tamiah Bridgett-Alexander</strong> in Pittsburgh hosts Black hair classes specifically for foster and adoptive families.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span><strong className="text-ink">The California Alliance of Caregivers</strong> has produced videos for non-Black caregivers covering natural hair care step by step.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span><strong className="text-ink">YouTube:</strong> Search specifically for your child&rsquo;s hair type (e.g., &ldquo;4C hair wash day tutorial&rdquo;). The specificity matters.</span>
          </li>
        </ul>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Skin care</h3>
        <ul className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>Daily moisturization. Darker skin tends toward dryness. This is maintenance, not a response to a problem.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>Sunscreen that does not leave a white cast. Mineral sunscreens often do. Look for formulations specifically developed for darker skin tones.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>Vitamin D supplementation for darker skin in northern latitudes. Higher melanin concentration reduces UV-triggered vitamin D synthesis. Talk to your child&rsquo;s pediatrician.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>Find a dermatologist experienced with darker skin tones before you have a reason to urgently need one.</span>
          </li>
        </ul>

        {/* Racial mirrors */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Racial mirrors</h2>
        <p className="mt-5 text-warm-700">
          A racial mirror is a person of the same race as your child who serves as a real mentor or role model, not an acquaintance your child occasionally sees. This means people your child actually knows and spends time with.
        </p>
        <p className="mt-4 text-warm-700">
          Building this requires intentional choices:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>Choose doctors, coaches, music teachers, and tutors of your child&rsquo;s race where possible. This is not always achievable, but make it a criterion in your search.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>Choose activities, sports leagues, dance programs, art classes, and camps where your child will have race-concordant peers and adults in leadership roles.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>Build genuine friendships with adults of your child&rsquo;s race. This requires you to do the relational work first, before your child needs it.</span>
          </li>
        </ul>

        {/* Community */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Community involvement: real vs. performative</h2>
        <p className="mt-5 text-warm-700">
          Eating Ethiopian food is not the same as having Ethiopian friends. Going to one Chinese New Year parade annually is not community membership.
        </p>
        <p className="mt-4 text-warm-700">
          Real community membership means:
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            Regular, ongoing participation in spaces where your child&rsquo;s race is well represented
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            Relationships, not just exposure
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            Willingness to be a minority yourself in those spaces, consistently, over years
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            Consistency. One year of involvement followed by drifting away does not count.
          </li>
        </ul>

        {/* Heritage camps */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Heritage camps and programs</h2>
        <p className="mt-5 text-warm-700">
          These programs exist specifically to create community for transracial adoptive families. They are a starting point, not a complete answer.
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Program</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Focus</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">More info</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Heritage Camps for Adoptive Families",
                  "Nine culture-specific camps in Colorado: African/Caribbean, Chinese, Latin American, Korean-American, South Asian, Southeast Asian/Pacific Islander, Russian/Eastern European, and more",
                  "heritagecamps.org",
                ],
                [
                  "KAAN",
                  "Annual conference centered on the Korean adoption community, adoptee-led programming",
                  "wearekaan.org",
                ],
                [
                  "Together on the Journey",
                  "Family camps specifically for white parents and their Black and Brown adopted children",
                  "transracialjourneys.org",
                ],
              ].map(([prog, focus, url]) => (
                <tr key={prog} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 text-sm font-medium text-ink">{prog}</td>
                  <td className="px-4 py-3 text-sm text-warm-700">{focus}</td>
                  <td className="px-4 py-3 text-sm text-warm-500">{url}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Language */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Language</h2>
        <p className="mt-5 text-warm-700">
          The whole family takes heritage language classes, not just the child. Starting early matters. Maintenance is hard, and you should be realistic about that before committing.
        </p>
        <ul className="mt-4 space-y-3 text-warm-700">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <strong className="text-ink">Spanish</strong> is also professionally valuable in the United States in ways that will matter to your child&rsquo;s adult life.
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <strong className="text-ink">Korean and Mandarin</strong> connect to the two largest adoptee diaspora communities, where your child may eventually seek connection.
          </li>
        </ul>

        {/* Race conversations */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Age-appropriate race conversations</h2>
        <p className="mt-5 text-warm-700">
          Children notice race by ages 3 to 4. Waiting until adolescence means a decade of your child navigating a racial world without any tools from you.
        </p>

        <div className="mt-6 space-y-5">
          <div className="rounded-lg border border-stone-400/40 p-5">
            <p className="font-medium text-ink">Ages 3 to 5</p>
            <p className="mt-2 text-sm text-warm-700">
              People look different from each other. Some people are treated unfairly because of how they look. This is not fair. Use accurate vocabulary, including the word &ldquo;racism.&rdquo; Children this age can understand that something is wrong without a full historical explanation.
            </p>
          </div>
          <div className="rounded-lg border border-stone-400/40 p-5">
            <p className="font-medium text-ink">Ages 6 to 10</p>
            <p className="mt-2 text-sm text-warm-700">
              Children can understand history in age-appropriate terms. Slavery, the civil rights movement, Japanese American internment, the history of immigration restriction. The goal is not to traumatize but to explain why the world looks the way it does.
            </p>
          </div>
          <div className="rounded-lg border border-stone-400/40 p-5">
            <p className="font-medium text-ink">Adolescence</p>
            <p className="mt-2 text-sm text-warm-700">
              Explicit conversations about police interaction. Code-switching. Discrimination in dating and in hiring. What it is like to be a person of color in predominantly white spaces. Your teenager needs language for experiences that are already happening.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-teal-200 bg-teal-50 px-5 py-4">
          <p className="font-medium text-teal-800">When a racist incident happens in front of you</p>
          <p className="mt-1 text-sm text-teal-700">
            Name it and act. Adult adoptees consistently describe needing to see their parents do something, not become visibly uncomfortable and change the subject. Your response in those moments teaches your child whether racism is something the family confronts or something the family quietly absorbs.
          </p>
        </div>

        {/* What not to do */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">What not to do</h2>
        <ul className="mt-5 space-y-4 text-warm-700">
          {[
            [
              "Never say \"we don't see race in our family.\"",
              "The research on this is unambiguous. The colorblind framework is the single most consistently documented harmful approach in transracial adoption. It does not protect children from experiencing racism. It leaves them without language or family support for navigating it.",
            ],
            [
              "Don't count diverse acquaintances as community.",
              "The distinction between exposure and relationship is real, and children experience it.",
            ],
            [
              "Don't take your child to one cultural event a year and consider identity work done.",
              "Annual events are the beginning of a conversation, not a substitute for ongoing engagement.",
            ],
            [
              "Don't make your child responsible for educating you about race.",
              "This is an adult responsibility. Do the reading, take the classes, find the mentors yourself.",
            ],
            [
              "Don't center your own feelings when your child describes a racist experience.",
              "Your child needs to be heard first. Processing your own reaction is your work to do elsewhere.",
            ],
            [
              "Don't assume love compensates for the absence of identity work.",
              "Every adult transracial adoptee advocate, across every perspective, agrees it does not.",
            ],
          ].map(([title, detail]) => (
            <li key={title}>
              <strong className="text-ink">{title}</strong>{" "}{detail}
            </li>
          ))}
        </ul>

        {/* Adult adoptee advocates */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Adult transracial adoptee advocates</h2>
        <p className="mt-5 text-warm-700">
          These are people who have written and spoken publicly from lived experience. Reading their work before placement is more useful than reading it after.
        </p>
        <div className="mt-6 space-y-4">
          {[
            {
              name: "Hollee McGinnis",
              detail: "Korean adoptee. Founded Also-Known-As (akaonline.org) in 1996, an organization centered on adult adoptees as mentors for younger transracial adoptees.",
            },
            {
              name: "Angela Tucker",
              detail: "Black adoptee. Hosts The Adoptee Next Door podcast. Author of \"You Should Be Grateful.\" Subject of the documentary \"Closure.\"",
            },
            {
              name: "John Raible",
              detail: "Black and Puerto Rican adoptee, educator. Coined the term \"transracialization\" to describe the process by which transracial adoptees internalize the racial identity of their adoptive families.",
            },
            {
              name: "Rhonda Roorda",
              detail: "Black adoptee. Author of \"In Their Voices: Black Americans on Transracial Adoption.\" Read this before placement if you are adopting a Black child.",
            },
            {
              name: "Jane Jeong Trenka",
              detail: "Korean adoptee. Author of \"The Language of Blood.\" Co-founded TRACK (Truth and Reconciliation for the Adoption Community of Korea).",
            },
          ].map(({ name, detail }) => (
            <div key={name} className="rounded-lg border border-stone-400/40 p-4">
              <p className="font-medium text-ink">{name}</p>
              <p className="mt-1 text-sm text-warm-700">{detail}</p>
            </div>
          ))}
        </div>

        {/* Community-specific sections */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Community-specific considerations</h2>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Black children</h3>
        <p className="mt-4 text-warm-700">
          Anti-Blackness is specific, not generic racism. The experiences your child will face are not interchangeable with the experiences of Asian or Latino adoptees.
        </p>
        <p className="mt-4 text-warm-700">
          The National Association of Black Social Workers issued a position statement against the transracial adoption of Black children in 1972. Adult Black adoptees hold a range of views on this position, and you should engage with the actual critique rather than dismissing it. Read Rhonda Roorda&rsquo;s &ldquo;In Their Voices&rdquo; before placement.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Asian adoptees</h3>
        <p className="mt-4 text-warm-700">
          The &ldquo;model minority&rdquo; assumption leads white parents to underestimate how much racial identity work is needed. Asian children in predominantly white families do not automatically have an easier experience because of how Asian Americans are perceived in the United States.
        </p>
        <p className="mt-4 text-warm-700">
          Korean adoptees are also navigating something specific: South Korea&rsquo;s 2025 formal acknowledgment of widespread fraud and coercion in its international adoption program. This is a live issue in Korean adoptee communities. Watch Deann Borshay Liem&rsquo;s documentary &ldquo;First Person Plural&rdquo; for a foundational perspective.
        </p>

        <h3 className="mt-8 font-serif text-2xl tracking-tight text-ink">Indigenous children</h3>
        <p className="mt-4 text-warm-700">
          The Indian Child Welfare Act (ICWA) applies. This is not optional legal compliance. Contact the tribe. Work with an ICWA-experienced attorney from the start. Read Susan Devan Harness&rsquo;s &ldquo;Bitterroot&rdquo; before proceeding.
        </p>
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="font-medium text-amber-800">ICWA applies regardless of your intent</p>
          <p className="mt-1 text-sm text-amber-700">
            ICWA violations can result in adoptions being invalidated. An ICWA-experienced attorney is not optional due diligence, it is a basic requirement. Do not proceed with any adoption involving a child who may have Indigenous heritage without proper legal guidance.
          </p>
        </div>

        {/* Support organizations */}
        <h2 className="mt-14 font-serif text-3xl tracking-tight text-ink">Support organizations</h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-stone-400/40">
          <table className="w-full">
            <thead className="bg-cream-100 text-left text-xs text-warm-500">
              <tr>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Organization</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">What they offer</th>
                <th className="px-4 py-2.5 font-medium uppercase tracking-[0.1em]">Website</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Pact, An Adoption Alliance",
                  "Monthly support groups for transracial adoptive parents facilitated by experienced adoptive parents",
                  "pactadopt.org",
                ],
                [
                  "Together on the Journey",
                  "Family camps for white parents and their Black and Brown adopted children",
                  "transracialjourneys.org",
                ],
                [
                  "Heritage Camps for Adoptive Families",
                  "Culture-specific camps in Colorado for adoptive families",
                  "heritagecamps.org",
                ],
                [
                  "KAAN",
                  "Annual conference, Korean adoption community, adoptee-centered programming",
                  "wearekaan.org",
                ],
                [
                  "EmbraceRace",
                  "Resources for raising children to understand and navigate race",
                  "embracerace.org",
                ],
                [
                  "Families Rising",
                  "Advocacy and resources for adoptive, foster, and kinship families",
                  "wearefamiliesrising.org",
                ],
              ].map(([org, desc, url]) => (
                <tr key={org} className="border-t border-stone-400/40">
                  <td className="px-4 py-3 text-sm font-medium text-ink">{org}</td>
                  <td className="px-4 py-3 text-sm text-warm-700">{desc}</td>
                  <td className="px-4 py-3 text-sm text-warm-500">{url}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sources */}
        <div className="mt-14 border-t border-warm-300/40 pt-8">
          <p className="text-xs text-warm-500">
            Sources: AFCARS Report (FY 2023); Feigelman and Silverman (1984); Simon and Altstein (2000); Baden (2002); Lee (2003); Evan B. Donaldson Adoption Institute; McGinnis et al., &ldquo;Beyond Culture Camp&rdquo; (2009); Korean Adoptee Diaspora Project; South Korea Ministry of Health and Welfare adoption review (2025); NABSW position statement (1972, reaffirmed 1994); Indian Child Welfare Act (25 U.S.C. 1901). Organization information current as of May 2026 &mdash; verify directly with each organization.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/guides/open-adoption" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            &larr; Open adoption guide
          </Link>
          <Link href="/guides" className="text-sm font-medium text-teal-600 hover:text-teal-700">
            All guides &rarr;
          </Link>
        </div>
      </div>

      <section className="border-t border-warm-300/40 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
            Get one email when something is worth your time.
          </h2>
          <p className="mt-3 text-warm-700">New guides, policy changes, and the occasional founder note. No spam.</p>
          <NewsletterForm formId="guide-transracial-adoption-newsletter-email" />
        </div>
      </section>
    </article>
  );
}
