export const generalFaqs = [
  ['Do you offer free estimates?', 'Yes. We will look at the space, explain your options and give you a clear price before any work starts.'],
  ['What areas do you serve?', 'We are based in Alexandria and work throughout Central Louisiana, including Pineville, Leesville, Marksville and Natchitoches.'],
  ['What is the difference between open-cell and closed-cell foam?', 'Open-cell is lighter, expands more and is great for air sealing and sound. Closed-cell is dense and rigid, has a higher R-value per inch and resists moisture. Our open vs. closed cell guide covers it in detail.'],
  ['How long does a spray foam job take?', 'Most homes are done in a day or two. Larger commercial and metal building jobs are scheduled in stages. We will give you a timeline with your estimate.'],
  ['Is spray foam safe once it is installed?', 'Once it is applied and has cured, the foam is inert. During spraying and the ventilation period afterward, we ask people and pets to stay out of the area.'],
  ['Can you spray over my old insulation?', 'We usually remove old insulation where we are spraying so the foam bonds to the surface. In some attics, we leave the attic floor alone and spray the roof deck instead.'],
  ['Do you offer emergency or after-hours service?', 'Our regular hours are Monday through Friday, 7 AM to 5 PM, and we offer after-hours service for emergencies. Call us.'],
  ['Do you only do insulation?', 'No. We also build steel buildings and greenhouses and repair floating boathouses.'],
]

// Stages for the scroll-driven attic animation.
export const atticStages = [
  {
    n: '01', title: 'The heat gets in',
    text: 'Louisiana sun bakes the roof. Heat radiates through the deck and humid air leaks through every gap. An unsealed attic can climb well past 130°F.',
  },
  {
    n: '02', title: 'We spray the deck',
    text: 'Foam goes on as a liquid directly to the underside of the roof deck, sealing seams, nail holes and gaps as it goes.',
  },
  {
    n: '03', title: 'It expands to fill',
    text: 'In seconds it expands into a continuous layer, filling cracks and odd shapes that batts and blown fiberglass leave open.',
  },
  {
    n: '04', title: 'Sealed tight',
    text: 'The attic becomes part of the conditioned house. Heat and humid air stay outside, the AC runs less and the rooms below stay comfortable.',
  },
]

export const foamTypes = {
  open: {
    name: 'Open Cell',
    tagline: 'Expands big. Seals and quiets.',
    stats: [['R-value per inch', '≈ 3.5–3.8'], ['Density', '≈ 0.5 lb/ft³'], ['Expansion', '≈ 100× its liquid volume'], ['Moisture', 'Vapor-permeable'], ['Cost per inch', 'Lower']],
    best: ['Attic roof decks in homes', 'Interior walls & sound control', 'Large air-sealing jobs'],
  },
  closed: {
    name: 'Closed Cell',
    tagline: 'Dense, rigid and moisture-resistant.',
    stats: [['R-value per inch', '≈ 6–7'], ['Density', '≈ 2 lb/ft³'], ['Expansion', '≈ 30–40× its liquid volume'], ['Moisture', 'Vapor retarder'], ['Cost per inch', 'Higher']],
    best: ['Metal buildings & barndos', 'Crawl spaces & rim joists', 'Containers, RVs & wet areas'],
  },
}
