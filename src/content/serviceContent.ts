// Long-form copy and search metadata for each service page.
// General trade guidance written for this site: no prices, timelines or company
// claims. Professionals are independent; keep the referral wording.
import type { Faq, Point } from "./serviceDetails";

export type Content = {
  seoTitle: string;
  description: string;
  overview: string[];
  signs: string[];
  process: Point[];
  factors: Point[];
  faqs: Faq[];
};

const p = (title: string, body: string): Point => ({ title, body });
const f = (q: string, a: string): Faq => ({ q, a });

export const serviceContent: Record<string, Content> = {
  "residential-painting": {
    seoTitle: "House Painters in Tulsa, OK | Residential Painting",
    description: "Residential painting in Greater Tulsa: interior, exterior, cabinet, brick and commercial work. Get matched with a screened independent painting professional.",
    overview: [
      "Residential painting covers far more than walls. Ceilings, trim, doors, cabinets, siding and masonry each behave differently, and each needs its own preparation, primer and finish. Treating them all the same is the most common reason a new coat starts to fail early.",
      "Homes around Tulsa range from older properties with wood trim and plaster to newer builds with drywall and fibre-cement siding. A useful estimate starts with what your surfaces are made of, what is already on them and how each room or wall is used.",
      "Describe your project once and we identify an independent painting professional from our referral network. You discuss colours, products, scheduling and price with them directly, and agree a written scope before work begins.",
    ],
    signs: ["Paint is peeling, cracking or chalking", "Scuffs and stains no longer wipe off", "Caulk has split around trim and windows", "You are preparing to sell, rent or move in", "Colours no longer suit how you use the space"],
    process: [
      p("Look and listen", "Surfaces are checked and you explain what bothers you and what you want to end up with."),
      p("Prepare", "Cleaning, scraping, sanding, patching, caulking and priming as each surface requires."),
      p("Paint", "Finish coats applied in the agreed colours and sheens, with floors and belongings protected."),
      p("Walk through", "You review the result together and agree any touch-ups before it is called complete."),
    ],
    factors: [
      p("Surface and condition", "Sound, clean, dry surfaces hold paint. Damage and old glossy coatings add preparation."),
      p("Sheen", "Flat hides flaws, while satin and semi-gloss clean more easily on trim, kitchens and bathrooms."),
      p("Access", "High ceilings, stairwells, tall gables and tight spaces change equipment and labour."),
    ],
    faqs: [
      f("How often should a house be repainted?", "There is no fixed interval. It depends on exposure, wear, preparation and the coating used. Peeling, fading, chalking and stains are better guides than the calendar."),
      f("What if my home was built before 1978?", "Older homes can have lead-based paint. Mention the age of the house so it can be tested, and ask that any work disturbing it follows lead-safe practices."),
      f("How should I compare painting estimates?", "Check that each one lists the same surfaces, preparation, number of coats, products and exclusions. A lower price often means less preparation."),
    ],
  },
  "interior-painting": {
    seoTitle: "Interior Painting in Tulsa, OK | Walls, Ceilings & Trim",
    description: "Interior house painting in Greater Tulsa for walls, ceilings, trim and doors, with drywall patching and surface preparation. Request a free estimate.",
    overview: [
      "Interior painting changes how a home feels faster than almost any other improvement. A lasting result depends on the work you do not see: washing greasy spots, sanding glossy trim, filling holes, sealing stains and priming repairs so they do not flash through the finish.",
      "Each room asks something different. Bathrooms and kitchens need finishes that cope with moisture and cleaning, hallways and children's rooms need washable coatings, and ceilings usually look best with a flat finish that hides imperfections.",
      "Tell us which rooms you want painted, whether the home is occupied and what you want the space to feel like. We connect you with an independent professional who can confirm the scope and talk through colour and sheen.",
    ],
    signs: ["Walls show scuffs, fingerprints and patch marks", "Water or smoke stains are visible", "Trim and doors have yellowed or chipped", "Nail pops and hairline cracks have appeared", "You want to update dated colours"],
    process: [
      p("Protect the room", "Floors, furniture and fixtures are covered and hardware is removed or masked."),
      p("Repair and prime", "Holes and cracks are patched, sanded and spot-primed. Stains are sealed."),
      p("Cut in and roll", "Edges, ceilings, walls and trim are painted in a sensible order for clean lines."),
      p("Clean up and review", "Coverings come down and you check the finish in good light."),
    ],
    factors: [
      p("Colour change", "Going from dark to light, or covering stains, can need primer or an extra coat."),
      p("Ceilings and trim", "Including them takes more preparation but makes the walls look finished."),
      p("Occupied rooms", "Moving furniture, pets and daily routines affect how rooms are sequenced."),
    ],
    faqs: [
      f("What sheen should I choose?", "Flat for most ceilings, matte or eggshell for living areas and bedrooms, satin for busy halls and bathrooms, and semi-gloss for trim and doors are common starting points."),
      f("How should I prepare before the painter arrives?", "Remove pictures, small items and valuables, clear surfaces near walls and agree who moves large furniture."),
      f("Are low-odour paints available?", "Many interior paints are sold in low- or zero-VOC versions. Ask for them if anyone in the home is sensitive to odours."),
    ],
  },
  "exterior-painting": {
    seoTitle: "Exterior House Painting in Tulsa, OK",
    description: "Exterior painting in Greater Tulsa for siding, trim, doors and brick, with preparation planned for Oklahoma sun and storms. Request a free estimate.",
    overview: [
      "An exterior coating is a home's first line of defence against water and ultraviolet light. When it cracks or peels, moisture reaches the wood or masonry underneath and a paint job turns into a repair job.",
      "Oklahoma weather is demanding: hot sun on south and west walls, sudden storms, hail, humid spells and freezing nights. Preparation and the choice of coating should reflect what each side of your home actually faces.",
      "Send us the address and describe the siding, trim and any damage you have noticed. We match the project with an independent professional who can assess the exterior and plan the work around the forecast.",
    ],
    signs: ["Paint is peeling, blistering or chalky to the touch", "Bare wood is showing", "Caulk joints are open around windows and doors", "Colour has faded on the sunny sides", "Soft or swollen trim boards"],
    process: [
      p("Wash and inspect", "Dirt, mildew and chalk are removed and damaged areas are identified."),
      p("Scrape, sand and repair", "Loose paint is taken off, soft wood is repaired and joints are caulked."),
      p("Prime", "Bare and repaired areas are primed with a product suited to the material."),
      p("Coat and inspect", "Finish coats go on in suitable weather, then the whole exterior is checked."),
    ],
    factors: [
      p("Siding type", "Wood, fibre cement, vinyl, stucco and brick need different products and methods."),
      p("Height and access", "Second storeys, steep lots and landscaping affect ladders and staging."),
      p("Condition", "The amount of scraping and repair is usually the biggest variable."),
    ],
    faqs: [
      f("What is the best time of year to paint outside?", "Spring and autumn often bring suitable temperatures, but the real test is the product's stated temperature range, a dry surface and no rain expected while it cures."),
      f("Can vinyl siding be painted?", "Often, with a paint rated for vinyl. Very dark colours can cause some vinyl to warp, so check the product and siding guidance first."),
      f("Should the house be pressure washed first?", "Washing is important, but pressure must be controlled so water is not driven behind siding or into soft wood. Surfaces need to dry before coating."),
    ],
  },
  "commercial-painting": {
    seoTitle: "Commercial Painting in Tulsa, OK | Offices & Retail",
    description: "Commercial painting in Greater Tulsa for offices, retail and other business properties, planned around your operating hours. Request an estimate.",
    overview: [
      "Commercial painting has to protect the building without getting in the way of the business. Customers, staff, stock and equipment all need to be considered before anyone opens a tin.",
      "Offices, shops, restaurants, common areas and exterior walls wear differently. High-traffic corridors benefit from scrubbable coatings, while exposed exterior walls need products that stand up to weather.",
      "Tell us the type of property, the areas involved and when work can happen. We identify an independent professional who can discuss phasing, access, safety and a written scope with you.",
    ],
    signs: ["Entrances and corridors look marked and tired", "Exterior paint is fading or peeling", "A new tenant or brand refresh is coming", "Repairs have left patchy walls", "Lease or property standards require repainting"],
    process: [
      p("Site review", "Areas, surfaces, access and operating hours are confirmed."),
      p("Phasing plan", "Work is divided so essential areas stay usable."),
      p("Prepare and paint", "Surfaces are repaired and coated with protection and clear signage."),
      p("Sign-off", "Each area is reviewed and open items are listed and resolved."),
    ],
    factors: [
      p("Working hours", "Evening or weekend work can reduce disruption and affects planning."),
      p("Durability", "Traffic, cleaning routines and impacts guide the coating system."),
      p("Height and equipment", "Tall walls may need lifts or staging and extra safety measures."),
    ],
    faqs: [
      f("Can work happen outside business hours?", "Ask for it in your request. Availability depends on the professional and the property."),
      f("What should a commercial scope include?", "Areas and surfaces, preparation, products, number of coats, work hours, protection, cleanup and exclusions."),
      f("Do you need insurance details?", "Ask the matched professional for the licensing and insurance information your property or landlord requires before work begins."),
    ],
  },
  "cabinet-painting": {
    seoTitle: "Cabinet Painting & Refinishing in Tulsa, OK",
    description: "Kitchen cabinet painting and vanity refinishing in Greater Tulsa with degreasing, sanding, adhesion primer and durable finishes. Free estimate.",
    overview: [
      "Painting cabinets can refresh a kitchen or bathroom without replacing sound boxes and doors. It is also one of the least forgiving paint jobs: grease, old clear coats and constant handling will expose any shortcut.",
      "A durable finish usually means labelling and removing doors and drawer fronts, degreasing, scuff sanding, using an adhesion primer and applying a cabinet-grade coating with enough time to cure.",
      "Send us a few details about your cabinets, such as wood, laminate or previously painted, and the look you want. We match you with an independent professional to assess suitability.",
    ],
    signs: ["Finish is worn around handles", "Doors look dated but the layout works", "Previous paint is chipping", "Stain colour makes the room feel dark", "You are updating counters or backsplash"],
    process: [
      p("Remove and label", "Doors, drawers and hardware come off and are numbered for refitting."),
      p("Degrease and sand", "Contamination is removed and the surface is dulled for grip."),
      p("Prime and coat", "Adhesion primer, sanding between coats and a durable finish."),
      p("Cure and refit", "Parts are rehung and aligned once the finish is ready to handle."),
    ],
    factors: [
      p("Material", "Solid wood, veneer, laminate and thermofoil differ in how well they accept paint."),
      p("Grain", "Open-grain woods such as oak show texture unless it is filled."),
      p("Door count", "The number of doors, drawers and panels drives the labour."),
    ],
    faqs: [
      f("Is painting better than replacing cabinets?", "If the boxes are solid and you like the layout, painting is worth considering. Water damage or a poor layout may point to replacement."),
      f("When can I use the cabinets again?", "Dry to the touch is not fully cured. Ask for the product's cure guidance and treat doors gently during that period."),
      f("Brush, roller or spray?", "Spraying usually gives the smoothest result on doors. The professional will explain what suits your space and protection needs."),
    ],
  },
  "brick-painting": {
    seoTitle: "Brick Painting & Limewash in Tulsa, OK",
    description: "Brick painting and limewash in Greater Tulsa, starting with brick condition and moisture before a compatible masonry coating is chosen.",
    overview: [
      "Painted brick can transform a tired exterior or fireplace, but brick is porous and needs to release moisture. The wrong coating can trap water and lead to peeling or damaged masonry.",
      "Before choosing a colour, the brick and mortar should be checked for cracks, loose joints, efflorescence and damp. Problems with gutters, grading or flashing need attention first.",
      "Decide between an opaque breathable masonry paint and a limewash with a softer, mineral look. Tell us about the brick and we connect you with an independent professional to assess it.",
    ],
    signs: ["Brick colour clashes with the rest of the home", "Old paint on brick is flaking", "White salt deposits appear on the surface", "Mortar joints are cracked or missing", "You want a softer limewashed look"],
    process: [
      p("Assess moisture", "Damp, salts and damaged mortar are identified and causes addressed."),
      p("Clean", "Dirt and loose material are removed and the wall is left to dry."),
      p("Prime if needed", "A masonry primer is used where the chosen system calls for it."),
      p("Apply finish", "Breathable paint or limewash is worked into the texture and joints."),
    ],
    factors: [
      p("Paint or limewash", "Paint gives solid colour; limewash lets more texture and variation show."),
      p("Reversibility", "Painted brick is very difficult to return to bare, so test a sample first."),
      p("Texture", "Rough brick and deep joints use more material and time."),
    ],
    faqs: [
      f("Will painting brick trap moisture?", "It can with a coating that does not breathe, or over damp masonry. That is why condition and moisture are evaluated first."),
      f("Can I test the colour first?", "Yes, ask for a sample area. Brick texture and daylight change how colours read."),
      f("Is limewash the same as whitewash?", "Both use a thin mineral-style look, but products differ. Confirm exactly which product and finish are being proposed."),
    ],
  },
  "home-remodeling": {
    seoTitle: "Home Remodeling in Tulsa, OK",
    description: "Home remodeling in Greater Tulsa: bathrooms, kitchens, room updates and multi-trade renovation. Get matched with a screened independent professional.",
    overview: [
      "A remodel succeeds or struggles long before demolition. Knowing what you want to fix, what must stay and how the household will live during the work keeps decisions from being made in a hurry.",
      "Remodeling often connects several trades: carpentry, drywall, painting and sometimes plumbing or electrical work that requires separately licensed specialists. Sequencing them correctly avoids rework.",
      "Describe the rooms, the problems and your priorities. We identify an independent professional from our network who can discuss scope, permits, materials and pricing with you.",
    ],
    signs: ["The layout no longer fits how you live", "Finishes are worn or dated", "Several small repairs keep adding up", "Storage and lighting fall short", "You are preparing a home for sale or new tenants"],
    process: [
      p("Define goals", "List must-haves, nice-to-haves and what cannot be disturbed."),
      p("Scope and select", "Agree the work, materials and who handles permits and specialist trades."),
      p("Build", "Demolition, rough work, repairs and finishes in order."),
      p("Finish and review", "Punch-list items are walked through and completed."),
    ],
    factors: [
      p("Hidden conditions", "Opening walls and floors can reveal damage that changes the plan."),
      p("Materials", "Lead times and finish choices affect both schedule and budget."),
      p("Permits", "Structural, plumbing or electrical changes may require permits in your city."),
    ],
    faqs: [
      f("Do I need a permit to remodel?", "Cosmetic work often does not, while structural, plumbing and electrical changes commonly do. Confirm with your city and the matched professional."),
      f("Should I remodel one room at a time?", "It keeps the home liveable, but plan the whole picture first so floors, colours and trim tie together."),
      f("How do I avoid budget surprises?", "Ask for a written scope, note allowances for materials and agree how changes are approved before they happen."),
    ],
  },
  "bathroom-remodeling": {
    seoTitle: "Bathroom Remodeling in Tulsa, OK",
    description: "Bathroom remodeling in Greater Tulsa: shower conversions, vanities, wall finishes, carpentry and moisture-ready paint. Request a free estimate.",
    overview: [
      "Bathrooms pack water, ventilation, storage and daily traffic into a small footprint. What sits behind the tile matters as much as what you see: waterproofing, sound framing and a working fan protect the rest of the house.",
      "Updates range from a new vanity, mirror and paint to converting a tub to a shower. Deciding early whether plumbing moves helps set realistic expectations.",
      "Tell us what is not working, who uses the room and the finish you like. We match you with an independent professional to plan the scope and any licensed trades required.",
    ],
    signs: ["Soft flooring near the tub or toilet", "Cracked grout or failing caulk", "Mildew keeps returning", "Too little storage or counter space", "The tub is hard to step into"],
    process: [
      p("Plan the layout", "Fixtures, storage, access and ventilation are settled first."),
      p("Open and repair", "Old finishes come out and any water damage is addressed."),
      p("Waterproof and install", "Surrounds, fixtures, vanity and trim are installed."),
      p("Seal and paint", "Caulking and moisture-appropriate coatings finish the room."),
    ],
    factors: [
      p("Moving plumbing", "Keeping fixtures where they are is usually simpler than relocating them."),
      p("Wet-area materials", "Panels, tile and solid surfaces differ in upkeep and installation."),
      p("Ventilation", "A properly vented fan helps paint and caulk last."),
    ],
    faqs: [
      f("Can a tub be converted to a walk-in shower?", "Often yes. Drain position, floor framing and waterproofing determine how it is done."),
      f("Will I be without the bathroom?", "Usually for part of the project. Ask for the expected sequence if it is your only one."),
      f("What paint works in a bathroom?", "A moisture-resistant interior paint, often satin, over a sound and dry surface, together with good ventilation."),
    ],
  },
  "kitchen-remodeling": {
    seoTitle: "Kitchen Remodeling in Tulsa, OK",
    description: "Kitchen remodeling in Greater Tulsa: cabinet painting, carpentry, drywall, wall changes and finish work. Get matched with an independent professional.",
    overview: [
      "The kitchen is usually the hardest room to do without, so planning matters. Start with how you cook and move through the space, then choose what to keep, refinish or replace.",
      "Not every update needs new cabinets. Refinishing, new hardware, trim, lighting, wall repair and paint can change the room considerably while keeping the layout and plumbing in place.",
      "Share your goals and a few details about the current kitchen. We connect you with an independent professional who can scope the work and coordinate the trades involved.",
    ],
    signs: ["Not enough storage or work surface", "Cabinet finishes are worn", "Poor lighting over work areas", "A wall blocks the flow between rooms", "Damaged drywall around counters or sink"],
    process: [
      p("Measure and plan", "Layout, appliances and storage are decided before ordering."),
      p("Prepare and remove", "A temporary kitchen is set up and old materials come out."),
      p("Build and install", "Carpentry, wall changes and specialist work proceed in order."),
      p("Finish", "Cabinet coatings, paint and trim, followed by a walkthrough."),
    ],
    factors: [
      p("Refinish or replace", "The condition of cabinet boxes is the main deciding point."),
      p("Layout changes", "Moving sinks, ranges or walls adds trades and possibly permits."),
      p("Order timing", "Cabinets and counters can take time to arrive and template."),
    ],
    faqs: [
      f("Can I remove the wall between kitchen and dining room?", "It depends on whether the wall is load-bearing or holds services. Have it assessed before planning around an open layout."),
      f("How do I cook during the work?", "Set up a temporary station with a fridge, microwave and water access nearby."),
      f("What should be chosen first?", "Appliances and layout, because cabinet sizes, plumbing and electrical positions follow from them."),
    ],
  },
  carpentry: {
    seoTitle: "Carpentry Services in Tulsa, OK | Trim, Wood & Decks",
    description: "Residential carpentry in Greater Tulsa for trim, wood repair, built-ins, decks and finish work, coordinated with painting. Free estimate.",
    overview: [
      "Good carpentry is what makes a paint job look finished. Straight trim, tight joints and sound boards give coatings something solid to hold on to.",
      "Work ranges from replacing a rotten sill or fascia board to installing trim, building shelves or repairing a deck. Outdoor wood needs attention to water: where it sits, where it drains and how it is sealed.",
      "Tell us what is damaged or what you want built. We identify an independent professional from our network who can look at the wood and recommend repair or replacement.",
    ],
    signs: ["Wood feels soft or crumbles", "Trim joints have opened up", "Doors or stairs stick or move", "Deck boards are cracked or loose", "You need storage built to fit"],
    process: [
      p("Inspect", "Damage is probed and the cause, often water, is identified."),
      p("Choose materials", "Species or composite is matched to the location and finish."),
      p("Repair or build", "Parts are cut, fitted and fastened securely."),
      p("Finish", "Holes and joints are filled, sealed and primed for paint or stain."),
    ],
    factors: [
      p("Exposure", "Exterior pieces need rot-resistant materials and sealed end grain."),
      p("Matching profiles", "Older mouldings may need to be matched or milled."),
      p("Structure", "Anything load-bearing needs careful assessment and may need a permit."),
    ],
    faqs: [
      f("Repair or replace rotted wood?", "Small, contained damage can often be repaired. Widespread or structural rot usually calls for replacement, along with fixing the water source."),
      f("Can new trim be matched to old?", "Usually closely. Keep or photograph a sample of the existing profile."),
      f("Should painting be part of the same project?", "It helps: fresh cuts and repairs can be primed and finished before weather reaches them."),
    ],
  },
  "deck-building": {
    seoTitle: "Deck Builders & Deck Repair in Tulsa, OK",
    description: "Deck building and repair in Greater Tulsa: new decks, board replacement, railings, stairs, staining and sealing. Request a free estimate.",
    overview: [
      "A deck is a structure that people stand on, so the parts underneath matter most. Footings, posts, beams, ledger connection and fasteners should be sound before anyone thinks about colour.",
      "Repairs may be as simple as replacing a few boards or tightening railings. A new deck starts with how you will use it, sun and shade, drainage and local requirements.",
      "Describe the deck you have or the one you want. We match you with an independent professional who can inspect or design it and confirm whether a permit is needed.",
    ],
    signs: ["Boards are spongy, split or cupped", "Railings move when pushed", "Fasteners are rusted or raised", "The deck pulls away from the house", "Stairs are uneven or unsafe"],
    process: [
      p("Assess or design", "Existing framing is inspected, or size and layout are planned."),
      p("Permits and materials", "Local requirements are confirmed and materials chosen."),
      p("Build or repair", "Framing, decking, rails and stairs are completed."),
      p("Protect", "Stain or seal is applied when the wood is ready to accept it."),
    ],
    factors: [
      p("Decking material", "Wood costs less to start but needs regular care; composite needs less upkeep."),
      p("Height and slope", "Raised decks need more structure, stairs and guards."),
      p("Drainage", "Water trapped against the house or under boards shortens a deck's life."),
    ],
    faqs: [
      f("Do I need a permit for a deck?", "Many cities require one, especially for raised or attached decks. Check with your city and the professional before building."),
      f("When can new lumber be stained?", "Pressure-treated wood often needs to dry first. A water drop that soaks in, rather than beading, is a common sign it is ready."),
      f("Can an old deck be saved?", "If the framing and posts are sound, replacing boards and rails may be enough. Rotten structure changes the answer."),
    ],
  },
  "wood-repair": {
    seoTitle: "Wood Rot Repair & Trim Repair in Tulsa, OK",
    description: "Wood repair in Greater Tulsa for rotted trim, fascia, siding, doors and built-ins, prepared ready for paint. Request a free estimate.",
    overview: [
      "Damaged wood rarely fixes itself. Once water gets in through a failed joint or peeling paint, rot spreads under the surface where it is harder to see.",
      "Common trouble spots are window sills, door frames, fascia, soffits, corner boards and anything close to the ground or a downspout.",
      "Send photos or describe what you see. We connect you with an independent professional who can find the extent of the damage and repair it ready for coating.",
    ],
    signs: ["A screwdriver sinks into the wood", "Paint bubbles over one spot", "Dark stains or fungus on boards", "Gaps and splits at joints", "Insect damage or sawdust"],
    process: [
      p("Find the source", "Leaks, splashing or poor drainage are identified."),
      p("Remove damage", "Unsound wood is cut back to solid material."),
      p("Rebuild", "New pieces or suitable fillers restore the shape."),
      p("Seal and prime", "All faces and cut ends are protected before painting."),
    ],
    factors: [
      p("Extent of rot", "What shows on the surface is often smaller than what is underneath."),
      p("Location", "High fascia and gables need safe access."),
      p("Pests", "Signs of termites or carpenter ants call for a pest specialist as well."),
    ],
    faqs: [
      f("Can I just paint over soft wood?", "No. Paint will not stop decay and will fail quickly. The damaged wood needs to be treated or replaced."),
      f("Are wood fillers reliable?", "For small, sound areas, yes. Structural or large damage needs new wood."),
      f("Why does rot come back?", "Usually because the water source was not fixed, or new cut ends were left unsealed."),
    ],
  },
  "deck-fence-staining": {
    seoTitle: "Deck & Fence Staining in Tulsa, OK",
    description: "Deck and fence staining and sealing in Greater Tulsa with cleaning and preparation to protect wood from sun and rain. Free estimate.",
    overview: [
      "Unprotected wood greys, cracks and soaks up water. Stain slows that down and brings back colour, provided it can actually penetrate the surface.",
      "That is why cleaning and drying come first. Old film-forming finishes may need to be stripped or sanded, and loose boards or posts should be repaired before any product goes on.",
      "Tell us the approximate length of fence or size of deck and what is on it now. We match you with an independent professional to recommend a system.",
    ],
    signs: ["Wood has turned grey", "Water soaks in instead of beading", "Old stain is patchy or peeling", "Mildew or algae on shaded sides", "Splinters and surface cracks"],
    process: [
      p("Repair", "Loose pickets, rails and boards are fixed."),
      p("Clean", "Dirt, mildew and failing finish are removed."),
      p("Dry", "The wood is given time to dry before coating."),
      p("Stain and seal", "Product is applied evenly, including edges and end grain where reachable."),
    ],
    factors: [
      p("Opacity", "Clear and semi-transparent show grain; solid stain hides more but can peel on decks."),
      p("Both sides", "Confirm whether one or both faces of a fence are included."),
      p("Weather", "A dry forecast and moderate temperatures help the stain cure."),
    ],
    faqs: [
      f("How often should a deck be restained?", "It depends on sun, traffic and product. When water stops beading or colour wears through, it is time to check."),
      f("Is spraying or brushing better?", "Spraying is quick on fences; brushing or back-brushing helps work stain into the wood."),
      f("Can new fences be stained right away?", "New treated wood often needs to dry first. The professional can check moisture readiness."),
    ],
  },
  "general-contracting": {
    seoTitle: "General Contracting in Tulsa, OK",
    description: "Residential general contracting in Greater Tulsa for multi-trade painting, carpentry, drywall and remodeling projects. Request a free estimate.",
    overview: [
      "When a project needs more than one trade, the gaps between them cause the trouble: who patches after the plumber, who paints after the carpenter, who is responsible for the schedule.",
      "A general contracting approach puts scope, order of work and communication in one place, which helps on whole-room updates, repair lists and properties being turned over.",
      "Give us your list, even if it is rough. We identify an independent professional suited to coordinating it and confirm what falls within their scope.",
    ],
    signs: ["Several trades are needed", "A long repair list after an inspection", "A rental or sale with a deadline", "Damage affecting walls, trim and ceilings", "You do not have time to coordinate it yourself"],
    process: [
      p("Gather the list", "Every item is written down and prioritised."),
      p("Define scope", "Responsibilities, materials and exclusions are set."),
      p("Coordinate", "Trades are sequenced so work is not undone."),
      p("Close out", "A walkthrough confirms the list is complete."),
    ],
    factors: [
      p("Number of trades", "More hand-offs mean more planning."),
      p("Licensed work", "Plumbing, electrical and HVAC need appropriately licensed specialists."),
      p("Access and timing", "Occupied homes and deadlines shape the sequence."),
    ],
    faqs: [
      f("What projects suit general contracting?", "Those with several connected tasks, such as a damaged room needing carpentry, drywall and paint."),
      f("Who is my point of contact?", "Agree this in writing with the matched professional before work starts."),
      f("How are changes handled?", "Ask that any change in scope or price is written and approved by you first."),
    ],
  },
  "drywall-repair": {
    seoTitle: "Drywall Repair in Tulsa, OK",
    description: "Drywall repair in Greater Tulsa: holes, cracks, seams, water damage and texture blending, ready for paint. Request a free estimate.",
    overview: [
      "A good drywall repair disappears. That takes more than filling the hole: the patch must be supported, taped, built up in thin coats, sanded and textured to match the wall around it.",
      "Cracks and stains also carry information. Recurring cracks may point to movement, and brown rings usually mean a leak that should be fixed before the surface is closed.",
      "Tell us how many areas need attention, their rough size and whether the wall is textured. We connect you with an independent professional to repair and prepare for paint.",
    ],
    signs: ["Holes from doors, anchors or fixtures", "Cracks along seams or above doorways", "Water stains or sagging areas", "Popped nails or screws", "Old patches that show through paint"],
    process: [
      p("Cut and support", "Damaged board is removed and backing is added where needed."),
      p("Tape and mud", "Joints are taped and compound applied in thin coats."),
      p("Sand and texture", "Edges are feathered and texture matched."),
      p("Prime", "Primer seals the repair so the finish looks even."),
    ],
    factors: [
      p("Texture matching", "Orange peel, knockdown and hand textures take different techniques."),
      p("Moisture", "Wet drywall should be removed once the leak is stopped."),
      p("Paint match", "Aged paint may mean repainting the whole wall for an even look."),
    ],
    faqs: [
      f("Will the repair be visible?", "A feathered, textured and primed repair should be hard to find. Painting corner to corner gives the most even result."),
      f("Why do cracks keep coming back?", "Seasonal movement or settlement can reopen them. Persistent or widening cracks deserve a closer look."),
      f("Can water-damaged drywall be kept?", "Lightly stained, firm and dry board may be sealed. Soft, sagging or mouldy board should be replaced."),
    ],
  },
  "popcorn-ceiling-removal": {
    seoTitle: "Popcorn Ceiling Removal in Tulsa, OK",
    description: "Popcorn ceiling removal in Greater Tulsa with containment, scraping, smoothing and repainting preparation. Test older ceilings for asbestos first.",
    overview: [
      "Popcorn texture dates a room, collects dust and is hard to clean or patch. Removing it gives a flatter, brighter ceiling that is easier to maintain.",
      "Age matters. Some textured ceilings installed before the 1980s contain asbestos, so older material should be tested by a qualified lab before anyone scrapes it. If asbestos is present, it needs a properly qualified abatement provider.",
      "Tell us the age of the home, the number of rooms and whether the ceiling has been painted. We match you with an independent professional to plan containment and finishing.",
    ],
    signs: ["Texture is flaking or falling", "Stains show on the ceiling", "Patches never match", "You want a smooth, modern finish", "You are repainting or selling the home"],
    process: [
      p("Test and contain", "Older texture is tested; rooms are sealed and floors covered."),
      p("Scrape", "Texture is softened where suitable and removed without gouging."),
      p("Skim and sand", "Tape joints and flaws are repaired and the ceiling smoothed."),
      p("Prime and paint", "A sealed, even finish completes the ceiling."),
    ],
    factors: [
      p("Painted texture", "Paint stops water soaking in, so removal or covering takes more work."),
      p("Ceiling height", "Vaulted and stairwell ceilings need extra access equipment."),
      p("Condition underneath", "Removal often reveals seams that need finishing."),
    ],
    faqs: [
      f("Does my popcorn ceiling contain asbestos?", "You cannot tell by looking. Have a sample tested by a qualified lab before disturbing older ceilings."),
      f("Is the mess manageable in a furnished home?", "Yes with containment, but remove what you can and expect dust control to be part of the scope."),
      f("Are there alternatives to scraping?", "A skim coat or new drywall over the texture can be options, depending on condition and test results."),
    ],
  },
  "mold-moisture-assessment": {
    seoTitle: "Mold & Moisture Assessment in Tulsa, OK",
    description: "Assessment of moisture-affected walls, ceilings and finishes in Greater Tulsa. Find the source before repairing or repainting.",
    overview: [
      "Stains, musty smells, bubbling paint and soft drywall are signs that moisture is getting somewhere it should not. Covering them without finding the source only hides the problem.",
      "An assessment looks at affected finishes and likely causes, such as roof or plumbing leaks, condensation, poor ventilation or drainage against the house.",
      "Tell us what you see and when it started. We identify an independent professional to assess it. Extensive mold or specialised remediation may need a separate qualified provider.",
    ],
    signs: ["A persistent musty smell", "Spots that return after cleaning", "Peeling paint or warped trim", "Stains on ceilings or lower walls", "Past flooding or leaks"],
    process: [
      p("Listen", "History of leaks, smells and changes is gathered."),
      p("Inspect", "Affected areas and likely water paths are checked."),
      p("Recommend", "Source repairs, drying and any specialist needs are outlined."),
      p("Restore", "Once dry and resolved, finishes can be repaired."),
    ],
    factors: [
      p("Source", "Leaks, condensation and ground water call for different fixes."),
      p("Extent", "Hidden spread behind walls can change the scope."),
      p("Specialists", "Large or contaminated areas may need dedicated remediation."),
    ],
    faqs: [
      f("Can I paint over mold?", "No. The moisture source must be fixed and the growth removed; paint alone will not solve it."),
      f("How quickly should a leak be dealt with?", "Promptly. Drying wet materials within a day or two helps limit mold growth."),
      f("Is this a certified mold test?", "This is an assessment of finishes and moisture conditions. If laboratory testing or remediation is needed, a suitably qualified provider may be required."),
    ],
  },
  "odor-removal": {
    seoTitle: "Home Odor Removal & Stain Sealing in Tulsa, OK",
    description: "Odor removal in Greater Tulsa for smoke, pet and musty smells: find the source, clean, then seal and repaint where appropriate.",
    overview: [
      "Smells that survive ordinary cleaning have usually soaked into porous materials: drywall, ceiling texture, trim, carpet pad or subfloor.",
      "The order matters. The source is found and removed, surfaces are cleaned, and only then is a suitable sealing primer and finish applied to lock in what remains.",
      "Describe the smell, where it is strongest and the property's history. We match you with an independent professional to evaluate the best approach.",
    ],
    signs: ["Smoke residue or yellowed walls", "Pet odors that return in humid weather", "Musty rooms or closets", "Moving into or turning over a property", "Cooking odors held in cabinets"],
    process: [
      p("Trace the source", "Materials holding the odor are identified."),
      p("Remove and clean", "Contaminated items come out and surfaces are washed."),
      p("Seal", "An odor-blocking primer is applied where suitable."),
      p("Repaint and air out", "Fresh finishes and ventilation complete the job."),
    ],
    factors: [
      p("Type of odor", "Smoke, pet and moisture smells need different treatment."),
      p("Porous materials", "Some items cannot be cleaned and are better replaced."),
      p("Moisture", "A musty smell may need the moisture problem solved first."),
    ],
    faqs: [
      f("Will fresh paint remove smoke smell?", "Regular paint usually will not. Cleaning and an appropriate sealing primer are needed first."),
      f("Why does pet odor come back?", "Urine can reach the pad and subfloor, and humidity reactivates it. The affected layers need attention."),
      f("Can it be done between tenants?", "Often. Share the dates the property is vacant when you request it."),
    ],
  },
  "stucco-repair": {
    seoTitle: "Stucco Repair in Tulsa, OK",
    description: "Stucco repair in Greater Tulsa for cracks, holes and moisture damage, with texture and finish matching. Request a free estimate.",
    overview: [
      "Stucco sheds water well when it is intact. Cracks, holes and failed joints give water a way behind it, where it can affect sheathing and framing without much to see outside.",
      "Hairline cracks may only need sealing and coating. Wide, stepped or recurring cracks, bulges and stains need the cause investigated before patching.",
      "Tell us where the damage is and how long it has been there. We connect you with an independent professional to evaluate and plan the repair.",
    ],
    signs: ["Cracks that widen over time", "Bulging or hollow-sounding areas", "Stains below windows or roof lines", "Chunks missing near the ground", "Patches that do not match"],
    process: [
      p("Evaluate", "Cracks and moisture conditions are checked."),
      p("Open and repair", "Loose material is removed and underlying problems addressed."),
      p("Patch in layers", "New material is built up and allowed to cure."),
      p("Texture and coat", "The surface is matched and finished."),
    ],
    factors: [
      p("System type", "Traditional and synthetic stucco are repaired differently."),
      p("Texture match", "Matching an aged finish may mean coating a whole wall section."),
      p("Water entry", "Flashing and sealant failures must be corrected with the patch."),
    ],
    faqs: [
      f("Are hairline cracks serious?", "Often not, but they should be watched and sealed. Growing or stepped cracks deserve assessment."),
      f("Can the colour be matched?", "Closely in many cases. Weathering may make repainting the full elevation look better."),
      f("Can stucco be painted?", "Yes, with a coating suited to masonry, once repairs are cured and the surface is dry."),
    ],
  },
};
