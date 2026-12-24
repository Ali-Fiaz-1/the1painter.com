// Long-form copy and search metadata for each service page.
// General trade guidance written for this site: no prices, timelines or company
// claims. Customers hire the company directly.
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
    description: "Residential painting in Greater Tulsa: interior, exterior, cabinet, brick and commercial work, with certified painters and a 5-year workmanship warranty.",
    overview: [
      "Residential painting covers far more than walls. Ceilings, trim, doors, cabinets, siding and masonry each behave differently, and each needs its own preparation, primer and finish. Treating them all the same is the most common reason a new coat starts to fail early.",
      "Homes around Tulsa range from older properties with wood trim and plaster to newer builds with drywall and fibre-cement siding. A useful estimate starts with what your surfaces are made of, what is already on them and how each room or wall is used.",
      "Hire us directly. We agree a written scope with you, assign a dedicated project manager and stay responsible for the work from the first visit to the final walkthrough.",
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
      "Tell us which rooms you want painted, whether the home is occupied and what you want the space to feel like. We confirm the scope and talk through colour and sheen with you.",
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
      "Send us the address and describe the siding, trim and any damage you have noticed. We assess the exterior and plan the work around the forecast.",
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
      "Tell us the type of property, the areas involved and when work can happen. We discuss phasing, access, safety and a written scope with you.",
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
      f("Can work happen outside business hours?", "Ask for it in your request. Availability depends on the property and the schedule."),
      f("What should a commercial scope include?", "Areas and surfaces, preparation, products, number of coats, work hours, protection, cleanup and exclusions."),
      f("Do you need insurance details?", "Ask us for the licensing and insurance information your property or landlord requires before work begins."),
    ],
  },
  "cabinet-painting": {
    seoTitle: "Cabinet Painting & Refinishing in Tulsa, OK",
    description: "Kitchen cabinet painting and vanity refinishing in Greater Tulsa with degreasing, sanding, adhesion primer and durable finishes. Free estimate.",
    overview: [
      "Painting cabinets can refresh a kitchen or bathroom without replacing sound boxes and doors. It is also one of the least forgiving paint jobs: grease, old clear coats and constant handling will expose any shortcut.",
      "A durable finish usually means labelling and removing doors and drawer fronts, degreasing, scuff sanding, using an adhesion primer and applying a cabinet-grade coating with enough time to cure.",
      "Send us a few details about your cabinets, such as wood, laminate or previously painted, and the look you want. We assess whether they are a good candidate.",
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
      f("Brush, roller or spray?", "Spraying usually gives the smoothest result on doors. We will explain what suits your space and protection needs."),
    ],
  },
  "brick-painting": {
    seoTitle: "Brick Painting & Limewash in Tulsa, OK",
    description: "Brick painting and limewash in Greater Tulsa, starting with brick condition and moisture before a compatible masonry coating is chosen.",
    overview: [
      "Painted brick can transform a tired exterior or fireplace, but brick is porous and needs to release moisture. The wrong coating can trap water and lead to peeling or damaged masonry.",
      "Before choosing a colour, the brick and mortar should be checked for cracks, loose joints, efflorescence and damp. Problems with gutters, grading or flashing need attention first.",
      "Decide between an opaque breathable masonry paint and a limewash with a softer, mineral look. Tell us about the brick and we will assess it.",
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
    description: "Home remodeling in Greater Tulsa: bathrooms, kitchens, room updates and multi-trade renovation from one accountable company.",
    overview: [
      "A remodel succeeds or struggles long before demolition. Knowing what you want to fix, what must stay and how the household will live during the work keeps decisions from being made in a hurry.",
      "Remodeling often connects several trades: carpentry, drywall, painting and sometimes plumbing or electrical work that requires separately licensed specialists. Sequencing them correctly avoids rework.",
      "Describe the rooms, the problems and your priorities. We discuss scope, permits, materials and pricing with you and manage the work.",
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
      f("Do I need a permit to remodel?", "Cosmetic work often does not, while structural, plumbing and electrical changes commonly do. Confirm with your city and your project manager."),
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
      "Tell us what is not working, who uses the room and the finish you like. We plan the scope with you, including any licensed trades required.",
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
    description: "Kitchen remodeling in Greater Tulsa: cabinet painting, carpentry, drywall, wall changes and finish work from one company.",
    overview: [
      "The kitchen is usually the hardest room to do without, so planning matters. Start with how you cook and move through the space, then choose what to keep, refinish or replace.",
      "Not every update needs new cabinets. Refinishing, new hardware, trim, lighting, wall repair and paint can change the room considerably while keeping the layout and plumbing in place.",
      "Share your goals and a few details about the current kitchen. We scope the work and coordinate the trades involved.",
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
      "Tell us what is damaged or what you want built. We look at the wood and recommend repair or replacement.",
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
      "Describe the deck you have or the one you want. We inspect or design it and confirm whether a permit is needed.",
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
      f("Do I need a permit for a deck?", "Many cities require one, especially for raised or attached decks. Check with your city and with us before building."),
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
      "Send photos or describe what you see. We find the extent of the damage and repair it ready for coating.",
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
  "general-contracting": {
    seoTitle: "General Contracting in Tulsa, OK",
    description: "Residential general contracting in Greater Tulsa for multi-trade painting, carpentry, drywall and remodeling projects. Request a free estimate.",
    overview: [
      "When a project needs more than one trade, the gaps between them cause the trouble: who patches after the plumber, who paints after the carpenter, who is responsible for the schedule.",
      "A general contracting approach puts scope, order of work and communication in one place, which helps on whole-room updates, repair lists and properties being turned over.",
      "Give us your list, even if it is rough. We coordinate it and confirm what falls within the scope.",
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
      f("Who is my point of contact?", "Agree this in writing with your project manager before work starts."),
      f("How are changes handled?", "Ask that any change in scope or price is written and approved by you first."),
    ],
  },
  "drywall-repair": {
    seoTitle: "Drywall Repair in Tulsa, OK",
    description: "Drywall repair in Greater Tulsa: holes, cracks, seams, water damage and texture blending, ready for paint. Request a free estimate.",
    overview: [
      "A good drywall repair disappears. That takes more than filling the hole: the patch must be supported, taped, built up in thin coats, sanded and textured to match the wall around it.",
      "Cracks and stains also carry information. Recurring cracks may point to movement, and brown rings usually mean a leak that should be fixed before the surface is closed.",
      "Tell us how many areas need attention, their rough size and whether the wall is textured. We repair them and prepare for paint.",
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
      "Tell us the age of the home, the number of rooms and whether the ceiling has been painted. We plan containment and finishing with you.",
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
      "Tell us what you see and when it started. We assess it. Extensive mold or specialised remediation may need a separate qualified provider.",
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
      "Describe the smell, where it is strongest and the property's history. We evaluate the best approach.",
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
      "Tell us where the damage is and how long it has been there. We evaluate it and plan the repair.",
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
  "limewash": {
    seoTitle: "Brick Limewash in Tulsa, OK | Exterior & Fireplaces",
    description: "Brick limewash in Greater Tulsa for exteriors and fireplaces: a natural, textured finish applied by certified painters. Free estimate.",
    overview: ["Limewash is a thin mineral finish that soaks into porous brick instead of sitting on top of it. The result is softer than paint, with the joints and texture still visible.", "It can be applied solid for a clean, even colour or rinsed and distressed so some of the original brick shows through. Exteriors and interior fireplaces are both common.", "The deciding factor is the brick itself. Previously sealed or painted brick often will not absorb limewash, so we test the surface before recommending it."],
    signs: ["Red or orange brick dates the front of the house", "You want character, not a flat painted look", "A fireplace dominates the living room", "The brick is bare and still absorbs water", "You are updating the exterior colour scheme"],
    process: [p("Test", "Water and sample patches show how the brick absorbs and how the finish will read."), p("Clean and protect", "Brick is washed, allowed to dry and surrounding surfaces are covered."), p("Apply", "Limewash goes on in thin coats and is distressed to the agreed level."), p("Walk through", "We review coverage and variation with you before calling it complete.")],
    factors: [p("Previous coatings", "Sealed or painted brick may need a different masonry coating."), p("Moisture", "Damp walls and failing mortar are corrected first."), p("Look", "Solid coverage and distressed finishes take different amounts of handwork.")],
    faqs: [f("Is limewash the same as whitewash?", "Not quite. Whitewash is often thinned paint. Limewash is a lime-based mineral finish that bonds with porous masonry."), f("Can limewash be removed?", "Fresh limewash can be rinsed back. Once cured it is difficult to remove completely, so approve a sample first."), f("Will it change colour when wet?", "Lime finishes can look darker or more transparent while wet and return to their colour as they dry.")],
  },
  "caulking": {
    seoTitle: "Caulking Services in Tulsa, OK | Windows, Trim & Siding",
    description: "Caulking in Greater Tulsa: failed sealant removed and joints resealed around windows, trim and siding before painting.",
    overview: ["Caulk is the small detail that keeps water out of joints. When it cracks or pulls away, moisture reaches wood and drywall and paint begins to fail from behind.", "Oklahoma temperature swings make materials move. A good joint needs the old material removed, a clean surface and a flexible sealant sized to the gap.", "Caulking is often part of an exterior repaint, and it can also be booked on its own as maintenance."],
    signs: ["Cracked or missing caulk around windows", "Gaps opening between trim and siding", "Peeling paint along joints", "Drafts or water marks near openings", "Dark, mouldy lines in wet areas"],
    process: [p("Inspect", "We find failed joints and signs of water entry."), p("Remove", "Loose and failed sealant is cut out."), p("Seal", "Joints are filled with the right product and tooled smooth."), p("Check", "We review the joints with you and prime or paint as agreed.")],
    factors: [p("Joint size", "Wide gaps may need backer material or wood repair."), p("Exposure", "Wet and sunny elevations need tougher sealants."), p("Existing damage", "Rotten wood is repaired before sealing.")],
    faqs: [f("Can new caulk go over old?", "Usually not well. Removing failed material gives the new bead a surface to grip."), f("Should every gap be caulked?", "No. Some gaps let walls drain and breathe. We seal only the joints that should be sealed."), f("How soon can it be painted?", "It depends on the product and weather. We follow the manufacturer’s cure time.")],
  },
  "pressure-washing": {
    seoTitle: "Pressure Washing in Tulsa, OK | House & Driveway Cleaning",
    description: "Pressure washing in Greater Tulsa for house siding, driveways, patios and decks, on its own or before painting.",
    overview: ["Dirt, pollen, chalk and mildew stop paint and stain from bonding, and they make a sound house look tired.", "More pressure is not better. Siding, mortar and soft wood can be damaged or have water forced behind them, so the method and nozzle change with the surface.", "Washing can be booked on its own or as the first step of an exterior painting or staining project, with drying time built into the schedule."],
    signs: ["Green or black growth on shaded walls", "Chalky residue when you touch the paint", "Stained driveway or walkway", "Grey, weathered deck boards", "Painting or staining is coming up"],
    process: [p("Check", "Surfaces, fragile areas and openings are identified."), p("Protect", "Plants, fixtures and vulnerable openings are covered."), p("Wash", "Pressure and cleaner are matched to each surface."), p("Dry", "Surfaces dry fully before any coating.")],
    factors: [p("Surface", "Concrete, siding and wood each need a different approach."), p("Growth and stains", "Mildew and oil may need a cleaning solution."), p("Drying weather", "Humidity and temperature set the pace before painting.")],
    faqs: [f("Can pressure washing damage my house?", "It can if done carelessly. We adjust pressure and distance and use soft washing where appropriate."), f("How long before painting?", "Commonly a day or more, depending on material and weather."), f("Do I need to be home?", "Usually not, if water and exterior access are arranged.")],
  },
  "deck-staining": {
    seoTitle: "Deck Staining & Sealing in Tulsa, OK",
    description: "Deck staining in Greater Tulsa: cleaning, sanding and premium stain to protect your deck from sun and moisture. Free estimate.",
    overview: ["A deck takes direct sun, standing water and foot traffic. Stain slows the greying, cracking and splinters that follow when bare wood is left exposed.", "The finish only performs as well as the preparation. Old coatings, mildew and dirt must come off and the boards must be dry enough to absorb the new stain.", "Choose clear, semi-transparent or solid colour depending on how much grain you want to see and the condition of the wood."],
    signs: ["Water soaks in instead of beading", "Boards are turning grey", "The old finish is peeling", "Splinters or raised grain", "Mildew on shaded areas"],
    process: [p("Inspect", "Loose boards, fasteners and rot are identified."), p("Clean and sand", "Old finish and growth are removed and rough spots smoothed."), p("Stain", "Stain is applied and excess worked in so it does not sit and peel."), p("Cure", "We explain when the deck can be used and furnished again.")],
    factors: [p("Existing coating", "Solid stains may need stripping before a different system."), p("Wood moisture", "New or wet lumber must dry first."), p("Size and detail", "Railings and stairs take far more time than flat boards.")],
    faqs: [f("How often should a deck be restained?", "It depends on sun, traffic and stain type. When water stops beading, it is time to plan."), f("Stain or paint?", "Stain soaks in and wears gradually. Paint forms a film that can peel on horizontal boards."), f("Can you repair boards first?", "Yes. Deck repair and board replacement can be part of the same project.")],
  },
  "fence-staining": {
    seoTitle: "Fence Staining in Tulsa, OK | Wood Fence Protection",
    description: "Fence staining in Greater Tulsa: wash, prep and even stain coverage that protects wood fences from Oklahoma weather.",
    overview: ["A wood fence is one of the largest exposed surfaces on a property. Without protection it greys, warps and splits.", "Washing opens the wood so stain can soak in evenly. Spraying with back-brushing is common for long runs, with plants and neighbouring surfaces protected.", "Staining both sides gives the most even protection. Tell us if a shared fence needs a neighbour’s permission."],
    signs: ["Grey or patchy boards", "Cracking and warping", "Green growth near the ground", "A new fence that has had time to dry", "Listing or renting the property"],
    process: [p("Walk the line", "Damaged boards and posts are noted."), p("Wash", "Dirt and growth are removed and the fence dries."), p("Stain", "Stain is applied and worked into gaps and edges."), p("Review", "We check coverage with you from both sides.")],
    factors: [p("Length and sides", "One or both faces changes material and time."), p("Condition", "Loose boards are fixed before staining."), p("Access", "Vegetation and neighbouring yards affect the setup.")],
    faqs: [f("When can a new fence be stained?", "Once the lumber is dry enough to absorb. This can take weeks or months."), f("Can you stain only my side?", "Yes, though both sides last more evenly."), f("Will overspray be an issue?", "We check wind and cover nearby surfaces before spraying.")],
  },
  "repair-maintenance": {
    seoTitle: "Home Repair & Maintenance in Tulsa, OK",
    description: "Home repair and maintenance in Greater Tulsa: drywall, stucco, caulking, pressure washing, moisture and odor. One accountable company.",
    overview: ["Small failures spread. A cracked bead of caulk becomes rotten trim, and a slow leak becomes a stained, sagging ceiling.", "Our repair services cover the work that usually has to happen before paint or remodeling, and the upkeep that protects finished work.", "Send one list. We confirm what falls within our scope and what needs a separately licensed provider."],
    signs: ["Cracks or holes in walls", "Failed caulk and peeling joints", "Stains or musty smells", "Damaged stucco or trim", "A list of small jobs keeps growing"],
    process: [p("List", "You tell us everything that needs attention."), p("Assess", "Causes are checked, not only symptoms."), p("Repair", "Work is sequenced so finishes go on last."), p("Walk through", "Each item is reviewed with you.")],
    factors: [p("Cause", "A repair lasts only if the source is fixed."), p("Access", "Height and hidden areas change the work."), p("Matching", "Texture and colour determine how invisible a repair is.")],
    faqs: [f("Do you take small jobs?", "Tell us the list. Several small items are often best handled in one visit."), f("What if you find something bigger?", "We explain it and agree any scope change before doing it."), f("Do repairs carry a warranty?", "Our 5-year workmanship warranty applies to painting and remodeling projects; written documents state what is covered.")],
  },
  "property-services": {
    seoTitle: "Make-Ready & Property Painting in Tulsa, OK",
    description: "Property make-ready services in Tulsa: apartment, rental and Airbnb painting, repairs and coordinated cleaning from one company.",
    overview: ["Every vacant day costs money. Turnover work goes faster when painting, repairs and cleaning are planned as one job.", "We work with apartment communities, landlords, investors, property managers and short-term rental hosts.", "One dedicated project manager oversees the agreed work, with optional cleaning coordinated through Maid Joyful."],
    signs: ["A tenant has given notice", "Units show scuffs and wall damage", "Reviews mention worn rooms", "A property is going on the market", "Several vendors are hard to coordinate"],
    process: [p("Walk through", "We see the property and list the priorities."), p("Written scope", "Surfaces, repairs, materials and schedule are set out."), p("Complete", "Your project manager visits daily while work is active."), p("Hand back", "Final walkthrough, with optional Maid Joyful cleaning.")],
    factors: [p("Deadline", "The move-in or guest date shapes the sequence."), p("Condition", "Touch-up and full repaint are very different jobs."), p("Number of units", "Repeat work benefits from a fixed specification.")],
    faqs: [f("Can you work on several units?", "Yes. Send the unit count, floor plans if available and target dates."), f("Can colours be standardised?", "Yes. Agree a colour and sheen specification and reuse it at each turnover."), f("Is cleaning included?", "Cleaning is performed by our sister company, Maid Joyful. Qualifying projects may include a complimentary one-time service, confirmed in your written estimate.")],
  },
  "apartment-painting": {
    seoTitle: "Apartment Painting in Tulsa, OK | Multifamily Painters",
    description: "Apartment painters in Tulsa and Northeast Oklahoma: unit repaints, common areas, repairs and make-ready with coordinated cleaning.",
    overview: ["Apartment painting is about consistency and timing. Each unit has to look the same and be ready when the next resident arrives.", "We plan paint work around unit condition, existing finishes, colour specifications, occupancy and the target move-in date.", "We can handle individual unit repaints or coordinated multi-unit work, sequenced with maintenance teams, residents and cleaners."],
    signs: ["Turnovers are piling up", "Hallways and stairwells look worn", "Colours differ between units", "Exterior trim is peeling", "A leasing push is coming"],
    process: [p("Walk through", "We see the property and list the priorities."), p("Written scope", "Surfaces, repairs, materials and schedule are set out."), p("Complete", "Your project manager visits daily while work is active."), p("Hand back", "Final walkthrough, with optional Maid Joyful cleaning.")],
    factors: [p("Unit count", "Volume affects scheduling and staging."), p("Occupancy", "Occupied buildings need notice and access planning."), p("Specification", "A standard colour and sheen speeds every turn.")],
    faqs: [f("What do you need for an estimate?", "The property address, unit count, floor plans if available, condition and preferred colours or materials."), f("Can you paint exteriors and common areas?", "Yes, where included in the agreed scope."), f("Is cleaning included?", "Cleaning is performed by our sister company, Maid Joyful. Qualifying projects may include a complimentary one-time service, confirmed in your written estimate.")],
  },
  "rental-property-painting": {
    seoTitle: "Rental Property Painting in Tulsa, OK | Landlords",
    description: "Rental property painting in Tulsa: move-out repaints, wall repairs and updates for landlords, investors and property managers.",
    overview: ["Turnover is the moment to deal with wall damage, scuffed trim, faded finishes and other visible wear.", "We look at the property and help decide what belongs in a practical rental preparation scope, from touch-ups to a full repaint.", "Hidden conditions or additional work are reviewed with you before the scope changes."],
    signs: ["Move-out date is set", "Walls have holes and marks", "Cabinets and doors look tired", "The listing photos will show wear", "An investment property was just bought"],
    process: [p("Walk through", "We see the property and list the priorities."), p("Written scope", "Surfaces, repairs, materials and schedule are set out."), p("Complete", "Your project manager visits daily while work is active."), p("Hand back", "Final walkthrough, with optional Maid Joyful cleaning.")],
    factors: [p("Dates", "Move-out and move-in set the window."), p("Damage", "Repairs can matter more than paint."), p("Durability", "Washable sheens make the next turn easier.")],
    faqs: [f("Touch up or repaint?", "It depends on the age of the paint and whether an exact match exists. We advise after seeing it."), f("Do you work with property managers?", "Yes. Tell us access arrangements and who approves the scope."), f("Is cleaning included?", "Cleaning is performed by our sister company, Maid Joyful. Qualifying projects may include a complimentary one-time service, confirmed in your written estimate.")],
  },
  "airbnb-painting": {
    seoTitle: "Airbnb & Short-Term Rental Painting in Tulsa, OK",
    description: "Short-term rental painting in Tulsa: guest-ready refreshes, accent walls, repairs and updates planned around reservations.",
    overview: ["Guests judge a stay from the photos first. Clean walls and crisp trim help a listing look cared for.", "We plan around blocked dates, allowing for preparation, drying, finishing and cleaning before the next guest arrives.", "The right scope depends on current condition, high-traffic areas, access and the type of property."],
    signs: ["Scuffs behind beds and luggage areas", "Photos no longer match the rooms", "A quiet booking window is coming", "You are setting up a new listing", "Kitchen or bath feels dated"],
    process: [p("Walk through", "We see the property and list the priorities."), p("Written scope", "Surfaces, repairs, materials and schedule are set out."), p("Complete", "Your project manager visits daily while work is active."), p("Hand back", "Final walkthrough, with optional Maid Joyful cleaning.")],
    factors: [p("Booking window", "Block enough days for drying as well as painting."), p("Wear level", "High-traffic rooms need tougher finishes."), p("Design", "Accent walls and colour choices shape the photos.")],
    faqs: [f("Can you work between reservations?", "Share your blocked dates and we will discuss a realistic timeline."), f("Will the smell affect guests?", "Ask about low-odor products and allow airing time before arrival."), f("Is cleaning included?", "Cleaning is performed by our sister company, Maid Joyful. Qualifying projects may include a complimentary one-time service, confirmed in your written estimate.")],
  },
  "make-ready-services": {
    seoTitle: "Make-Ready Services in Tulsa, OK | Property Turnover",
    description: "Make-ready services in Tulsa: paint, drywall, carpentry, cabinet updates and cleaning coordinated for your next tenant or guest.",
    overview: ["Make-ready is everything between one occupant and the next. Missing one item can delay the move-in.", "We start with a walkthrough and a defined list of priorities. The written quote specifies surfaces, repairs, materials, coordination and expected scheduling.", "Scope can range from a simple repaint to a broader renovation."],
    signs: ["A unit is about to be vacated", "Several trades are needed", "Move-in date is close", "Past turns ran late", "Cleaning must follow the work"],
    process: [p("Walk through", "We see the property and list the priorities."), p("Written scope", "Surfaces, repairs, materials and schedule are set out."), p("Complete", "Your project manager visits daily while work is active."), p("Hand back", "Final walkthrough, with optional Maid Joyful cleaning.")],
    factors: [p("Scope", "Repaint only, or repairs and upgrades too."), p("Materials", "Lead times affect the start date."), p("Access", "Keys, codes and utilities must be ready.")],
    faqs: [f("What do you need from me?", "Address, access plan, unit count, target move-in or arrival date and the list of work."), f("Can you handle repairs and paint together?", "Yes, so finishes go on after repairs."), f("Is cleaning included?", "Cleaning is performed by our sister company, Maid Joyful. Qualifying projects may include a complimentary one-time service, confirmed in your written estimate.")],
  },
  "sell-ready": {
    seoTitle: "Sell-Ready Painting & Repairs in Tulsa, OK",
    description: "Get a Tulsa home ready to list: neutral repainting, curb appeal and repairs prioritised for buyers. Free estimate.",
    overview: ["Buyers notice wear quickly, and inspection items can slow a sale. A short, well-chosen list usually matters more than a large renovation.", "We help separate what should be fixed from what can be left, then work to your listing date.", "Ask your agent which updates matter in your neighbourhood; we can scope the work they recommend."],
    signs: ["You plan to list soon", "Rooms have strong personal colours", "The entry looks weathered", "An inspection flagged repairs", "The home will be photographed"],
    process: [p("Walk through", "We see the property and list the priorities."), p("Written scope", "Surfaces, repairs, materials and schedule are set out."), p("Complete", "Your project manager visits daily while work is active."), p("Hand back", "Final walkthrough, with optional Maid Joyful cleaning.")],
    factors: [p("Timeline", "Listing and photo dates come first."), p("Budget", "Spend where buyers look."), p("Condition", "Inspection items may take priority over paint.")],
    faqs: [f("What colours help a listing?", "Light, neutral colours tend to photograph well and suit more buyers. We cannot promise a sale price."), f("Can you fix inspection items?", "Many painting, drywall and carpentry items, yes. Licensed-trade work is identified separately."), f("Is cleaning included?", "Cleaning is performed by our sister company, Maid Joyful. Qualifying projects may include a complimentary one-time service, confirmed in your written estimate.")],
  },
  "construction-cleanup": {
    seoTitle: "Post-Construction Cleanup in Tulsa, OK | Maid Joyful",
    description: "Post-construction and remodeling cleanup in Tulsa by Maid Joyful Cleaning Co., sister company of The Number 1 Painter.",
    overview: ["Dust settles long after the last tool leaves. A proper clean is the difference between a finished job and a room you can use.", "Maid Joyful Cleaning Co., our sister company, removes ordinary job-related dust and cleans accessible finished surfaces to an agreed scope.", "Heavy demolition debris hauling, hazardous materials and specialised remediation need separate evaluation."],
    signs: ["Remodeling is wrapping up", "Fine dust on every surface", "A tenant or guest arrives soon", "You are moving back in", "Photos are scheduled"],
    process: [p("Agree the scope", "Rooms and tasks are listed."), p("Wait until safe", "Cleaning starts when work is complete and safe."), p("Clean", "Dust and residue are removed from agreed surfaces."), p("Check", "You review the result.")],
    factors: [p("Type of work", "Sanding and demolition leave more dust."), p("Size", "Rooms and fixtures set the time."), p("Occupancy", "Empty spaces clean faster.")],
    faqs: [f("Who performs the cleaning?", "Maid Joyful Cleaning Co., according to its agreed cleaning scope."), f("Is it free?", "Qualifying painting and remodeling projects may include a complimentary one-time service. Eligibility is confirmed in writing."), f("Can I book cleaning only?", "Yes. Visit MaidJoyful.com for standalone cleaning.")],
  },
  "diy-partnership": {
    seoTitle: "DIY Painting Partnership in Tulsa, OK",
    description: "Do the easy walls yourself and let certified painters handle trim, ceilings, cabinets, repairs and ladder work in Greater Tulsa.",
    overview: ["Some painting is very doable. Some of it shows every mistake or puts you on a tall ladder.", "With a DIY partnership you choose your share, and we define a clean line between your work and ours.", "It lowers total project cost without giving up the parts most likely to show errors."],
    signs: ["You enjoy painting but not trim", "Stairwells or gables are too high", "Cabinets need a smooth finish", "Repairs come before paint", "The budget is tight"],
    process: [p("Define the split", "You say what you want to do yourself."), p("Plan the order", "Prep and painting are sequenced so work does not collide."), p("We finish the hard parts", "Trim lines, high walls, repairs and tough surfaces."), p("Review", "We walk through our portion with you.")],
    factors: [p("Your time", "Set a realistic date for your share."), p("Matching", "Use the same products and sheens."), p("Warranty", "Our warranty applies to our workmanship, not to your portion.")],
    faqs: [f("Who buys the paint?", "Agree this up front so both parts match."), f("Does the warranty cover my painting?", "No. It covers the workmanship we perform, as written in your documents."), f("Can I switch mid-project?", "Yes. Tell us and we will revise the scope before doing more.")],
  },
};
