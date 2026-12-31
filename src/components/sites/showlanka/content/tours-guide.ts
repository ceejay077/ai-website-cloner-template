// Text below the package list on /sri-lanka-tours. Lengths, stops, seasons and categories come from
// content/tours.ts; the answers follow the FAQ and terms pages.
const link = (slug: string, label: string) => `<a href="/${slug}">${label}</a>`;

export const toursByLength = `
<p>Our Sri Lanka tour packages run from 3 to 27 days. The right length depends on how much of the island you want to see and how fast you like to travel.</p>
<ul>
<li><strong>3 to 6 days:</strong> a short break or stopover. Stay in the capital with ${link("colombo-two-nights-city", "Colombo city sightseeing")}, see ${link("discover-sigiriya-kandy-colombo", "Sigiriya, Kandy and Colombo in 4 days")}, or head for the coast on the ${link("sri-lanka-south-west-tour", "6-day south and west tour")}.</li>
<li><strong>8 to 10 days:</strong> the best-known sights in one trip. Compare the ${link("discover-economy-8-days-highlights", "8-day economy tour")} with the ${link("sri-lanka-highlights-10-days", "10-day Sri Lanka Highlights tour")}.</li>
<li><strong>12 to 15 days:</strong> time for the hill country, a safari and the beach. ${link("the-royal-route-15-days", "The Royal Route")} follows the ancient capitals, and the ${link("sri-lanka-north-east-highlights", "12-day North and East tour")} goes up to Jaffna.</li>
<li><strong>27 days:</strong> the whole island on the ${link("sri-lanka-the-wonder-of-asia", "Wonder of Asia tour")}.</li>
</ul>`;

export const toursByStyle = `
<ul>
<li><strong>Private tours:</strong> your own vehicle and chauffeur guide from airport pickup to the final drop-off. Most of our packages are private.</li>
<li><strong>Small-group tours:</strong> share the trip on the ${link("10-days-min-group-tours-sri-lanka", "10-day mini group tour")} or the ${link("ramayana-yatra", "Ramayana Yatra")}.</li>
<li><strong>Family tours:</strong> ${link("own-home-stay", "Own Home Stay with Kids")} is planned for winter and ${link("travel-with-kids", "Travel with Kids")} for summer.</li>
<li><strong>Honeymoons:</strong> ${link("romance-of-honeymoon", "Romance of Honeymoon")} is a 14-day trip with 5-star hotels on half board.</li>
<li><strong>Hiking and wildlife:</strong> ${link("true-adventure", "True Adventure")} combines hiking, rainforest and wildlife over 13 days.</li>
<li><strong>Women travelers:</strong> ${link("travel-girls-8-days-safety", "Travel Girls")} is an 8-day tour planned around safety.</li>
</ul>
<p>Season matters as well. Winter packages favor the south coast, while summer packages head to the east coast, where the sea is calmer at that time of year.</p>`;

export const toursFaq = `
<h3>Can I change a package?</h3>
<p>Yes. Ask for changes before you book and we will quote for them. During the trip you can swap sightseeing stops along the route, but the overnight stops stay fixed.</p>
<h3>Is airport pickup included?</h3>
<p>Our representative meets you in the arrivals hall with a name board and introduces you to your chauffeur guide. The free transfer applies to your booked arrival date.</p>
<h3>How do I book and pay?</h3>
<p>You pay a 30% advance by bank transfer to confirm. The balance is due within 21 days, or in full if you arrive less than 10 days after confirming. See the ${link("terms-and-conditions", "booking terms")}.</p>
<h3>Which months suit the beaches?</h3>
<p>In winter, choose the south coast: Mirissa, Tangalle, Hikkaduwa and Bentota. In summer, head east to Nilaveli, Uppuveli, Pasikuda or Arugam Bay.</p>
<h3>Can I join a group tour if I travel alone?</h3>
<p>Yes. Check the group tour dates, then ${link("contact", "contact a coordinator")} to confirm a seat.</p>`;
