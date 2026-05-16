
import { CustomCursor } from "@/components/custom-cursor"
import { GrainOverlay } from "@/components/grain-overlay"
import { MagneticButton } from "@/components/magnetic-button"
import Link from "next/link"

const roleDetails: Record<string, {
  title: string
  description: string
  overview: string
  responsibilities: string[]
  skills: string[]
  whatYouWillLearn: string[]
  whoWeWantToWork: string
  apply: string
}> = {
  "digital-marketing": {
    title: "Digital Marketing Intern",
    description: "Organic growth, storytelling & audience building",
    overview:
      "You enjoy figuring out why certain content spreads while other posts disappear. You notice trends early, think about audience behavior, and care more about meaningful engagement than vanity metrics.\n\nAt Close MA, you'll work on real brand growth across social platforms. You'll test ideas, analyze what resonates, and help shape content strategies that actually connect with people.",

    responsibilities: [
      "Help plan and execute organic content strategies across Instagram, LinkedIn, X, TikTok, and YouTube",
      "Track audience engagement and identify what content is actually resonating",
      "Work closely with scriptwriters, editors, and creatives to build consistent campaigns",
      "Experiment with new content ideas and improve them based on real feedback"
    ],

    skills: [
      "Curiosity about how social media, communities, and digital attention work",
      "Comfort reading basic analytics and spotting useful patterns",
      "Clear communication and strong creative instincts"
    ],

    whatYouWillLearn: [
      "How organic growth actually works in modern content ecosystems",
      "How to make creative decisions using both instinct and data",
      "Real campaign execution across fast-moving brand projects",
      "How to take ownership of projects and think like a growth operator"
    ],

    whoWeWantToWork:
      "You've probably spent more time than you'd admit wondering why certain creators, pages, or trends suddenly exploded. You enjoy figuring things out—even when there isn't an obvious answer.",
    apply:
      "Quick challenge: Pick a brand with a weak Instagram presence. What content direction would you test over the next 30 days, and why? Send it over directly via email or our instagram.",
  },
  "script-writing": {
    title: "Script Writing Intern",
    description: "Storytelling, short-form ideas & moments people remember",
    overview: "At Close MA, you'll write short-form scripts, campaign ideas, and storytelling concepts for real brands. Some ideas will work, some won't—but you'll learn quickly and experiment on what content works with what audience.",
    responsibilities: [
      "Write scripts for short-form content, campaigns, and brand storytelling",
      "Experiment with hooks, pacing, and different creative directions",
      "Collaborate with editors to turn ideas into finished videos",
      "Learn from feedback, audience reactions, and performance"
    ],
    skills: [
      "Strong writing and storytelling ability",
      "Understanding of different content formats",
      "Being able to create creative scripts under tight deadlines",
    ],
    whatYouWillLearn: [
      "How to write for different platforms and audiences",
      "The craft of creating compelling narratives in seconds",
      "Client collaboration and feedback integration",
      "How tone and voice shape audience connection",
    ],
    whoWeWantToWork: "You love to read (and actually read, manga and smuts don't count 🛐).  You care about ideas landing and not just sounding clever. You want to create content that people *actually* engage with, not just scroll past.",
    apply: "Send us your favorite script or piece of writing (from your portfolio or favorite media) and tell us why it works.",
  },
  "blogging": {
    title: "Blogging Intern",
    description: "Create engaging blog content & articles",
    overview: "Most long-form content is forgettable because it says nothing interesting. We care about writing that teaches, challenges, or makes someone rethink the basics. At Close MA, you'll write blogs, founder content, industry breakdowns, and opinion-led pieces designed to actually be read—not skimmed and forgotten.",
    responsibilities: [
      "Research industries, trends, and ideas worth talking about",
      "Turn complex ideas into something clear and genuinely engaging",
      "Create ton of noise around the idea. Yes, definitely what you thought. "
    ],
    skills: [
      "Curiosity and genuine interest in how things work",
      "Ability to research, synthesize, and simplify ideas",
      "Comfort writing long-form and founder-style content",
      "Willingness to experiment and learn from feedback",
    ],
    whatYouWillLearn: [
      "How to research and validate claims for credibility",
      "Long-form content strategy",
      "How to write for different industries and audiences",
      "Content distribution and repurposing",
    ],
    whoWeWantToWork: "You love analyzing Case Studies and Articles of any sort. Understand and create hypothetical WHAT-IFS. You love the thrill to debate but at the same time you are very situationally aware.",
    apply: "Choose a boring industry and make us care about it in one paragraph. Bonus points if your take is unexpectedly opinionated.",
  },
  "video-editing": {
    title: "Video Editing Intern",
    description: "Editing, pacing & visual storytelling",
    overview: " You will edit content for real campaigns while experimenting with pacing, rhythm, sound, and storytelling. Edits and content that actually feels right and tells the brand's story. We value uniqueness over everything.",
    responsibilities: [
      "Edit raw footage into polished videos (reels, shorts, long-form content)",
      "Experiment with pacing, sound design, motion, and visual rhythm",
      "Add effects, transitions, and motion graphics as needed",
      "Manage video assets and organize project files",
      "Collaborate with writers and creatives to shape final outputs",
    ],
    skills: [
      "Proficiency in video editing software (Adobe Premiere or DaVinci)",
      "Understanding of pacing and storytelling in video",
      "Advanced Color Grading and Tool Uses",
      "Creativity, Uniqueness and Attention to Vibe",
      "Ability to work on multiple projects simultaneously",
    ],
    whatYouWillLearn: [
      "Reform your own video editing workflows",
      "How to optimize videos for brands and companies, via storytelling and real data",
      "Videographics and its Psychology in Social Media",
      "P.S- [All of these by themselves are very big topics to master, so don't feel intimidated if your starting out, and If you think this is too easy then give it a try and let's see how correct you were.]"
    ],
    whoWeWantToWork: "You have a save reels or tiktok folder for edits you want to recreate or learn from. You notice editing choices, understand pacing, and can create videos that stop people's scrolls.",
    apply: "Share a video you've edited recently and tell us your editing philosophy (what matters most to you when cutting a video).",
  },
  "2d-3d-rendering": {
    title: "2D & 3D Rendering Intern",
    description: "Design visual assets & animations",
    overview: "Create stunning visual assets that bring brands to life. You'll work on 2D design, 3D modeling, and animations that elevate client campaigns and stand out in the market.",
    responsibilities: [
      "Create 2D and 3D visual assets for client campaigns",
      "Design animations and motion graphics for video content",
      "Develop brand-consistent visual designs",
      "Iterate on designs based on feedback and briefs",
      "Stay updated on design trends and tools",
    ],
    skills: [
      "Proficiency in design software (Adobe Suite, Blender, Cinema 4D, etc.)",
      "Understanding of color theory and composition",
      "Creative problem-solving",
      "Ability to work within brand guidelines",
      "Patience and attention to detail",
    ],
    whatYouWillLearn: [
      "Professional 3D modeling and rendering workflows",
      "Animation principles and keyframing",
      "How to translate creative briefs into stunning visuals",
      "Client presentation and iteration processes",
      "Industry-standard tools and best practices",
    ],
    whoWeWantToWork: "For this specific category, we are just looking for people who are heavily inspired by 2D/2.5D/3D models and animations. If you can visualize it and have the basic skills to get started, you can learn it on the way. Deadlines help for that matter. Feel free to apply",
    apply: "Share your design portfolio (2D, 3D, animations—whatever you're proudest of) OR Instagram account if you're a creator, and tell us what inspires your creative direction.",
  },
  "photo-videography": {
    title: "Photo & Videography Intern",
    description: "Cinematic visuals, creative direction & making things feel intentional",
    overview: "You notice the good and bad of what makes a photo or video intentional. Not just technically but also from a storytelling and emotional standpoint.\n\nAt Close MA, you'll shoot campaigns, people, products, and creative content while helping us make everyday shoots feel more intentional and visually aesthetic.",
    responsibilities: [
      "Capture photo and video content across different styles and settings",
      "Help direct framing, poses, mood, and overall visual feel",
      "Experiment with lighting, movement, and composition",
      "Work with editors and creatives to bring concepts to life"
    ],
    skills: [
      "Strong visual eye and understanding of aesthetic quality",
      "Basic photography/videography skills and equipment knowledge",
      "Ability to follow direction while bringing creative ideas",
      "Comfort taking direction for poses, expressions, and composition",
      "Reliability and attention to vibe",
    ],
    whatYouWillLearn: [
      "How to create and execute shoot concepts that feel intentional",
      "Adapting your style to different brands and campaign needs",
      "Using lighting, angles, and composition to enhance storytelling",
      "Collaborating with editors and creatives to shape the final output",
      "Post Production Workflows",
      "Equipment management and backup protocols",
    ],
    whoWeWantToWork: "You can make ordinary places feel cinematic. You naturally notice when someone looks awkward on camera and instinctively know how to fix it.. You have a portfolio of work and can show us your creative vision.",
    apply: "Share your best photography or videography work and tell us what you're trying to capture or communicate through your lens.",
  },
}

interface RolePageProps {
  params: Promise<{ slug: string }>
}

// Required by Next.js static export: enumerate all slugs at build time.
export function generateStaticParams() {
  return Object.keys(roleDetails).map((slug) => ({ slug }))
}

export default async function RoleDetailPage({ params }: RolePageProps) {
  const { slug } = await params
  const role = roleDetails[slug]

  if (!role) {
    return (
      <main className="relative flex min-h-screen w-full items-center justify-center bg-background">
        <CustomCursor />
        <GrainOverlay />
        <div className="text-center">
          <h1 className="mb-4 font-sans text-4xl font-light text-foreground">Role not found</h1>
          <Link href="/">
            <MagneticButton variant="primary">
              Back to Home
            </MagneticButton>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="relative w-full bg-background">
      <CustomCursor />

      <div className="min-h-screen w-full">
        {/* Header */}
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-foreground/10 bg-background/80 px-6 py-6 backdrop-blur-sm md:px-12 lg:px-16" aria-label="Page navigation">
          <Link
            href="/"
            className="font-mono text-xs text-foreground/60 transition-colors hover:text-foreground md:text-sm"
            aria-label="Back to home page"
          >
            ← Back
          </Link>
          <h2 className="font-sans text-lg font-light text-foreground md:text-xl">Close MA</h2>
          <div className="w-20" aria-hidden="true" />
        </nav>

        {/* Role Details */}
        <section className="flex flex-col items-center px-6 py-16 md:px-12 md:py-24 lg:px-16">
          <div className="w-full max-w-4xl">
            <div className="mb-12">
              <h1 className="mb-2 font-sans text-4xl font-light tracking-tight text-foreground md:text-5xl lg:text-6xl">
                {role.title}
              </h1>
              <p className="font-mono text-xs text-foreground/60 md:text-sm">/ {role.description}</p>
            </div>

            <div className="space-y-16">
              {/* Overview */}
              <div>
                <h3 className="mb-4 font-sans text-2xl font-light text-foreground md:text-3xl">
                  What You&apos;ll Do
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground/75 md:text-lg">
                  {role.overview}
                </p>
              </div>

              {/* Responsibilities */}
              <div>
                <h3 className="mb-6 font-sans text-2xl font-light text-foreground md:text-3xl">
                  Your Responsibilities
                </h3>
                <ul className="space-y-3" role="list">
                  {role.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex gap-4" role="listitem">
                      <span className="flex-shrink-0 font-mono text-xs text-foreground/40" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-sm text-foreground/70">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills */}
              <div>
                <h3 className="mb-6 font-sans text-2xl font-light text-foreground md:text-3xl">
                  Skills You Should Have (or Be Ready to Learn)
                </h3>
                <ul className="space-y-2" role="list">
                  {role.skills.map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-3" role="listitem">
                      <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" aria-hidden="true" />
                      <span className="font-mono text-sm text-foreground/70">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What They'll Learn */}
              <div>
                <h3 className="mb-6 font-sans text-2xl font-light text-foreground md:text-3xl">
                  What You&apos;ll Learn Here
                </h3>
                <ul className="space-y-2" role="list">
                  {role.whatYouWillLearn.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3" role="listitem">
                      <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" aria-hidden="true" />
                      <span className="font-mono text-sm text-foreground/70">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Who We Want */}
              <div className="rounded-lg border border-foreground/10 bg-foreground/5 p-6 md:p-8">
                <h3 className="mb-4 font-sans text-2xl font-light text-foreground md:text-3xl">
                  Who We Want to Work With
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground/75 md:text-lg">
                  {role.whoWeWantToWork}
                </p>
              </div>

              {/* CTA */}
              <div className="flex flex-col items-center gap-8 border-t border-foreground/10 pt-12 md:gap-12 md:pt-16">
                <div className="w-full text-center">
                  <h3 className="mb-4 font-sans text-2xl font-light text-foreground md:text-3xl">
                    Sound Like You?
                  </h3>
                  <p className="mb-8 font-mono text-xs text-foreground/60 md:text-sm">
                    {role.apply}
                  </p>
                </div>
                <Link href="/#apply">
                  <MagneticButton
                    variant="primary"
                    aria-label={`Apply for ${role.title} position`}
                  >
                    Apply Now
                  </MagneticButton>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <section className="border-t border-foreground/10 px-6 py-12 md:px-12 lg:px-16">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <p className="font-mono text-xs text-foreground/50">Questions? Reach out anytime</p>
            <a
              href="mailto:closema.info@gmail.com"
              className="font-mono text-sm text-foreground/70 transition-colors hover:text-foreground"
            >
              closema.info@gmail.com
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
