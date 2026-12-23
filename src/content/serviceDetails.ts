// Page copy for each service: why it matters, the common options and service FAQs.
// General guidance written for this site. It states no prices, timelines or
// company claims; those belong to the written estimate from the professional.

export type Point = { title: string; body: string };
export type Faq = { q: string; a: string };
export type Detail = { why: Point[]; options: Point[]; faqs: Faq[] };

const p = (title: string, body: string): Point => ({ title, body });
const f = (q: string, a: string): Faq => ({ q, a });

export const serviceDetails: Record<string, Detail> = {
  "residential-painting": {
    why: [
      p("Preparation comes first", "Scraping, patching, sanding and priming are defined up front, because they decide how long a finish holds."),
      p("Coatings chosen for the surface", "Walls, siding, cabinets and brick each need a different primer, coating and sheen."),
      p("One point of contact to start", "Tell us once. We match the project with an independent professional suited to the surfaces involved."),
    ],
    options: [
      p("Inside", "Walls, ceilings, trim, doors and cabinets."),
      p("Outside", "Siding, brick, trim, doors and architectural details."),
      p("Business properties", "Offices, retail and other commercial spaces planned around opening hours."),
    ],
    faqs: [
      f("Can interior and exterior work be done in one project?", "It can. Describe both when you submit your project so the matched professional can plan the order of work and protection for each."),
      f("Who chooses the paint and colours?", "You make the final choice. The professional can explain which products and sheens suit each surface."),
    ],
  },
  "interior-painting": {
    why: [
      p("Your home stays protected", "Floors, furniture and fixtures are part of the scope, not an afterthought."),
      p("Sheen matched to the room", "Bathrooms, kitchens, bedrooms and hallways take different wear and moisture."),
      p("Repairs before colour", "Holes, cracks and stains are addressed first so they do not show through the new finish."),
    ],
    options: [
      p("Single room refresh", "One room or an accent wall."),
      p("Whole home repaint", "Walls, ceilings, trim and doors, often planned room by room."),
      p("Trim and doors only", "A crisp update where the walls are still in good shape."),
    ],
    faqs: [
      f("Do I need to move my furniture?", "Agree this in the written scope. Some professionals move and cover larger pieces; small and fragile items are usually best moved by you."),
      f("Can I stay at home during the work?", "Most interior projects can be done in an occupied home. Tell us about children, pets or sensitivities so ventilation and room order can be planned."),
    ],
  },
  "exterior-painting": {
    why: [
      p("Built around Oklahoma weather", "Sun, storms and temperature swings decide both the coating system and the schedule."),
      p("The substrate is checked", "Peeling paint, soft wood and failed caulk are found before they are painted over."),
      p("Clear coverage", "The scope lists which elevations, trim, doors and details are included."),
    ],
    options: [
      p("Full repaint", "Siding, trim and doors in one coordinated colour plan."),
      p("Trim and doors", "Refresh the details that usually wear first."),
      p("Repair and repaint", "Wood repair and caulking followed by the new coating."),
    ],
    faqs: [
      f("What happens if it rains?", "Exterior coatings need suitable surface and air conditions, so work is rescheduled around wet or very cold weather."),
      f("Should the house be washed first?", "Surfaces need to be clean and dry for paint to bond. Ask for cleaning and drying time to be listed in the scope."),
    ],
  },
  "commercial-painting": {
    why: [
      p("Planned around your business", "Work areas and hours are agreed so customers and staff can keep moving."),
      p("Durable where it counts", "High-traffic walls, doors and frames can take tougher, washable finishes."),
      p("A written estimate", "Surfaces, access, occupancy and repairs are evaluated before pricing."),
    ],
    options: [
      p("Offices", "Workspaces, meeting rooms and common areas."),
      p("Retail", "Sales floors, storefront trim and back rooms."),
      p("Exterior", "Siding, masonry and trim, where suitable."),
    ],
    faqs: [
      f("Can work happen outside opening hours?", "Ask for it when you submit the project. Availability depends on the matched professional."),
      f("Do you handle drywall patching too?", "Patching and surface preparation can be included in the same scope."),
    ],
  },
  "cabinet-painting": {
    why: [
      p("Cleaning is not skipped", "Grease and residue are removed so primer can bond to a high-touch surface."),
      p("Made to be handled", "Cabinet coatings are chosen for cleaning, contact and cure."),
      p("A new look without replacement", "Sound cabinets can often be refinished rather than torn out."),
    ],
    options: [
      p("Kitchen cabinets", "Doors, drawer fronts and frames."),
      p("Bathroom vanities", "A smaller project that changes the whole room."),
      p("Colour change", "From dark stain to a light painted finish, or the reverse."),
    ],
    faqs: [
      f("How soon can I use the cabinets?", "Coatings dry before they fully cure. Ask the professional how gently to treat doors and drawers in the first weeks."),
      f("Are the doors removed?", "Removing doors and hardware generally gives a cleaner result. Confirm the method in the written scope."),
    ],
  },
  "brick-painting": {
    why: [
      p("Moisture is checked first", "Brick needs to breathe. Damp or damaged masonry is identified before coating."),
      p("Compatible products", "The coating is chosen for masonry and the existing surface."),
      p("An honest decision", "Painting brick is hard to reverse, so options are discussed before work starts."),
    ],
    options: [
      p("Solid paint", "An even, uniform colour across the brick."),
      p("Limewash", "A mineral-style masonry finish that lets character show through."),
      p("Trim coordination", "Trim and doors updated to suit the new brick colour."),
    ],
    faqs: [
      f("Can any brick be painted?", "Not always. Moisture problems, loose mortar or some existing coatings need attention first."),
      f("Limewash or paint?", "Limewash gives a softer, varied look; paint gives solid coverage. Ask to see which suits your brick."),
    ],
  },
  "home-remodeling": {
    why: [
      p("One plan across trades", "Carpentry, drywall and paint are sequenced so one trade does not undo another."),
      p("Scope written down", "Assumptions, repairs and exclusions are listed before work begins."),
      p("Matched to the project", "We look for an independent professional suited to the rooms and work involved."),
    ],
    options: [
      p("Room update", "Finishes, trim and fixtures in one space."),
      p("Kitchen or bathroom", "The rooms where most systems meet."),
      p("Multi-room renovation", "Coordinated improvements planned in stages."),
    ],
    faqs: [
      f("Where should I start?", "List the rooms, what is not working today and what you want to keep. That gives the professional a clear starting scope."),
      f("What if something unexpected is found?", "Hidden damage can appear once surfaces are opened. Changes to the scope should be discussed and agreed in writing before extra work starts."),
    ],
  },
  "bathroom-remodeling": {
    why: [
      p("Moisture is planned for", "Surfaces and coatings are selected for humidity and repeated cleaning."),
      p("Access is protected", "Valves and connections that must stay reachable are considered early."),
      p("Small room, clear sequence", "Trades are ordered so the room is out of use no longer than needed."),
    ],
    options: [
      p("Shower conversion", "A tub-to-shower change or a new surround."),
      p("Vanity and finishes", "New vanity or refinished one, trim, mirror area and paint."),
      p("Full update", "Coordinated improvements across the room."),
    ],
    faqs: [
      f("Can I keep my layout?", "Keeping plumbing where it is usually keeps the project simpler. Say if you want to move fixtures so it can be assessed."),
      f("Is the bathroom usable during work?", "Plan for it to be unavailable for part of the project, especially if it is your only one, and ask about the sequence."),
    ],
  },
  "kitchen-remodeling": {
    why: [
      p("Designed around daily use", "Movement, storage, lighting and cleanability come before finishes."),
      p("Cabinets may be kept", "Refinishing sound cabinets can change a kitchen without replacing everything."),
      p("Trades in the right order", "Wall changes, repairs, carpentry and paint are coordinated."),
    ],
    options: [
      p("Cosmetic refresh", "Cabinet painting, trim and walls."),
      p("Partial update", "Selected cabinets, wall changes and finishes."),
      p("Wider remodel", "Coordinated improvements to the whole room."),
    ],
    faqs: [
      f("Do I need new cabinets?", "Not necessarily. If the boxes are sound, painting or refinishing may be enough."),
      f("Can you open up a wall?", "Wall changes need to be assessed for structure and services first. Include it in your project description."),
    ],
  },
  carpentry: {
    why: [
      p("Repairs and finish together", "Wood repair, trim and coatings are planned so the result looks intentional, not patched."),
      p("Condition is checked", "Rot and damage are traced before new material goes in."),
      p("Detail work", "Clean joints and paint-ready surfaces are part of the scope."),
    ],
    options: [
      p("Trim and built-ins", "Finish carpentry indoors."),
      p("Wood repair", "Replacing damaged boards, frames and trim."),
      p("Outdoor wood", "Decks, fences, stairs and railings."),
    ],
    faqs: [
      f("Repair or replace?", "It depends on how far damage goes and whether the source of moisture is fixed. The professional should explain the reason for either."),
      f("Is painting included?", "It can be. Ask for priming and finish coats to be listed with the carpentry."),
    ],
  },
  "deck-building": {
    why: [
      p("Structure and finish as one system", "Drainage, fasteners and sun exposure are considered with the boards you see."),
      p("Repairs are assessed first", "Some decks need boards and railings, not a rebuild."),
      p("Maintenance planned", "You learn what the wood will need after the work."),
    ],
    options: [
      p("New deck", "Designed for how you use the yard."),
      p("Repair", "Boards, stairs and railings."),
      p("Refinish", "Cleaning, preparation, stain and seal."),
    ],
    faqs: [
      f("Do I need a permit?", "Requirements vary by city and by the size and height of the deck. Confirm who checks and obtains any permit before work starts."),
      f("When can a new deck be stained?", "New wood often needs time to dry before stain will take. Ask the professional for timing based on the lumber used."),
    ],
  },
  "wood-repair": {
    why: [
      p("The cause is addressed", "Water entry is looked for so the repair does not fail again."),
      p("Matched profiles", "Replacement trim is chosen to sit naturally with what is there."),
      p("Ready for paint", "Surfaces are filled, sanded and primed to take a finish."),
    ],
    options: [
      p("Spot repair", "Filling and patching small damaged areas."),
      p("Board replacement", "Removing rotten sections and fitting new wood."),
      p("Trim and built-ins", "Repairing or adding detail work."),
    ],
    faqs: [
      f("How do I know if wood is rotten?", "Soft spots, peeling paint and dark staining are common signs. A professional can probe and confirm."),
      f("Can you match old trim?", "Often a close profile is available, and some can be made up. Ask before the work is agreed."),
    ],
  },
  "deck-fence-staining": {
    why: [
      p("Clean wood takes stain", "Washing and drying are part of the job, not extras."),
      p("Stain suited to exposure", "Sun, rain and the existing finish guide the product."),
      p("Protection, not just colour", "A sound coating helps wood stand up to the weather."),
    ],
    options: [
      p("Clear or natural", "Shows the grain with light protection."),
      p("Semi-transparent", "Adds colour while the grain still shows."),
      p("Solid", "Even colour that covers weathered or mixed boards."),
    ],
    faqs: [
      f("How often should it be re-coated?", "It depends on sun exposure, traffic and the product. Horizontal deck boards usually wear sooner than fences."),
      f("Can you stain over old stain?", "Usually after cleaning and preparation, if the products are compatible. Peeling coatings need removal first."),
    ],
  },
  "general-contracting": {
    why: [
      p("Clear responsibility", "A single point of coordination from scope through finish."),
      p("Trades coordinated", "Sequencing is planned so work is not redone."),
      p("Defined finish line", "A final quality walkthrough closes the project."),
    ],
    options: [
      p("Repair project", "Several related repairs handled together."),
      p("Improvement project", "Carpentry, drywall and paint in one scope."),
      p("Remodel support", "Coordination for qualifying multi-trade work."),
    ],
    faqs: [
      f("What counts as a qualifying project?", "Submit the details and we will review them. Availability depends on the scope and on a suitable professional."),
      f("Who handles permits and licensed trades?", "Confirm this in the written scope before work starts, including which parts need a licensed specialist."),
    ],
  },
  "drywall-repair": {
    why: [
      p("Invisible is the goal", "Patching, feathering and texture blending are planned before paint."),
      p("The cause is noted", "Stains and cracks can point to water or movement that needs attention."),
      p("Paint-ready handover", "Walls are sanded and primed to accept a finish."),
    ],
    options: [
      p("Holes and dents", "From nail pops to larger patches."),
      p("Cracks and seams", "Taping and finishing failed joints."),
      p("Texture blending", "Matching the surrounding wall or ceiling."),
    ],
    faqs: [
      f("Will the patch show?", "A well-feathered and primed patch blends closely. Painting the whole wall gives the most even result."),
      f("Can water-damaged drywall be saved?", "Only after the leak is fixed and the area is assessed. Soft or mouldy board is normally replaced."),
    ],
  },
  "popcorn-ceiling-removal": {
    why: [
      p("Containment first", "Scraping is messy, so floors, walls and vents are covered."),
      p("Testing before scraping", "Older ceiling texture can contain asbestos and should be tested first."),
      p("A finished ceiling", "Scraping is followed by smoothing and preparation for paint."),
    ],
    options: [
      p("Smooth finish", "A flat, modern ceiling."),
      p("Light texture", "A subtle texture that hides small imperfections."),
      p("Removal and repaint", "Primer and fresh ceiling paint in the same scope."),
    ],
    faqs: [
      f("Is popcorn ceiling dangerous to remove?", "Some older texture contains asbestos. Have it tested before anyone disturbs it, especially in an older home."),
      f("Can a painted popcorn ceiling be removed?", "Often, but it takes more work because paint stops water from softening the texture. It should be assessed first."),
    ],
  },
  "mold-moisture-assessment": {
    why: [
      p("Source before surface", "Covering a stain without fixing moisture does not solve it."),
      p("Honest limits", "Specialized remediation may need a separate qualified provider."),
      p("Repairs coordinated after", "Drywall, wood and paint can follow once conditions are dry."),
    ],
    options: [
      p("Stained walls or ceilings", "Assess what is wet, damaged or only discoloured."),
      p("Persistent odors", "Trace the source before choosing a treatment."),
      p("Exterior cracks", "Check stucco and finishes where water may enter."),
    ],
    faqs: [
      f("Do you remove mold?", "This service assesses affected finishes and moisture conditions. Where specialized remediation is needed, a separate qualified provider may be required."),
      f("Can I just paint over it?", "No. Paint does not fix the moisture or the growth underneath, and the problem usually returns."),
    ],
  },
  "odor-removal": {
    why: [
      p("Find it first", "Smoke, pets and moisture each need a different approach."),
      p("Clean, then seal", "Sealing works best on surfaces that have been properly cleaned."),
      p("Coatings that block", "Stain and odor blocking primers can be used where suitable."),
    ],
    options: [
      p("Cleaning", "Removing residue from affected surfaces."),
      p("Sealing", "Blocking primer over walls, ceilings or subfloors."),
      p("Replacement", "Removing material that cannot be recovered."),
    ],
    faqs: [
      f("Will new paint remove the smell?", "Ordinary paint usually will not. The source has to be cleaned or sealed with a suitable product."),
      f("Can smoke odor be treated?", "Often, with cleaning followed by a blocking primer and finish. Severity decides the approach."),
    ],
  },
  "stucco-repair": {
    why: [
      p("Cracks are read, not just filled", "Pattern and location can point to movement or water."),
      p("Moisture checked", "Trapped water is addressed before the surface is closed."),
      p("Blended finish", "Texture and coating are matched as closely as the wall allows."),
    ],
    options: [
      p("Crack repair", "Sealing and patching hairline and wider cracks."),
      p("Patch repair", "Rebuilding damaged sections."),
      p("Repair and coating", "A fresh exterior coating after repairs cure."),
    ],
    faqs: [
      f("Are hairline cracks a problem?", "Many are cosmetic, but they can let water in over time. Have them assessed, especially around windows and doors."),
      f("Will the repair match?", "Texture and colour can be matched closely. Coating the full wall gives the most uniform look."),
    ],
  },
};
