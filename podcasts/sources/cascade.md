# Wolves Change Rivers

## Episode facts

- **Game:** Wolves Change Rivers, part of The Deep Dive.
- **Link:** https://claude.ai/artifact/FnbyPb7DqihsoLCsQdmHSj
- **One-line idea:** Take away the hunter at the top of a food chain, or bring it back, and watch the change run down to the plants.
- **Chapters:** 0 Origins, 1 Three levels, 2 The starfish, 3 Otters and kelp, 4 Yellowstone, 5 What it means.

## Where the idea came from

For much of the twentieth century, predators were treated as pests. Governments paid to have them killed, and in Yellowstone the wolves were gone by the 1920s. The forester Aldo Leopold, who had shot wolves himself, later wrote in A Sand County Almanac (1949), in the essay "Thinking Like a Mountain", that mountains cleared of wolves were then stripped by too many deer.

In 1960 Nelson Hairston, Frederick Smith and Lawrence Slobodkin asked why the land stays green. Plants are everywhere, so plant-eaters are rarely short of food. Their answer was that predators hold the plant-eaters down.

Robert Paine tested an idea like this by hand. From 1963, on a stretch of rocky shore at Mukkaw Bay in Washington, he pried off the starfish and threw them into the sea. In 1980 he named the chain reaction a trophic cascade.

The timeline the game shows:

- **1949:** Aldo Leopold's A Sand County Almanac links missing wolves to deer stripping the mountains.
- **1960:** Hairston, Smith and Slobodkin ask why the world is green.
- **1966:** Robert Paine reports what happened when he removed starfish from a shore.
- **1974:** Estes and Palmisano compare Aleutian islands with and without sea otters.
- **1980:** Paine names the chain reaction a "trophic cascade".
- **1995:** Wolves are released in Yellowstone, about 70 years after the last were killed there.

## The idea, simply

Plant-eating animals could eat a lot more green stuff than they do. Scientists guessed that hunters keep the plant-eaters few, so plants survive. Wolves eat elk, and elk eat willows. Take the wolves away and more elk survive, so they eat more willows and the willows shrink. Bring the wolves back and the willows come back too.

Then a scientist pulled every starfish off a beach and watched the beach change. On that beach, mussels are the bullies: they grow over everything and take all the room. The starfish eats mussels and keeps them in check. In the sea, otters eat urchins and urchins eat kelp, so where there are otters there are underwater kelp forests.

The hunters at the top of a food chain can change the plants at the bottom, even though they never eat a leaf. On a beach and in the sea this has been shown clearly. On land, in a big park like Yellowstone, it is harder to measure, and scientists are still checking how strong it is.

## The idea, properly

**A trophic cascade** is a chain of effects that runs down a food web: predators change grazers, and grazers change plants.

**The three-level model.** The game uses a toy model with plants P, grazers H and predators Z:

- P' = rP(1 − P/K) − aPH
- H' = eaPH − mH − bHZ
- Z' = cbHZ − dZ

Plants grow towards a ceiling K. Grazers eat plants at rate a and turn a share e into young. Predators eat grazers at rate b and turn a share c into young. Each animal dies at its own rate, m or d. The settings are r = 1, K = 100, a = 0.02, e = 0.5, m = 0.4, b = 0.02, c = 0.5, d = 0.15.

The model has four resting points. With all three present it settles at plants 70, grazers 15, predators 15. The predators pin the grazers at d/(cb) = 15, whatever the plants do. Remove the predators and it settles at plants 40, grazers 30. So grazers double and plants fall from 70 to 40. The grazer-only state is open to invasion: a few predators released there will grow. Raising the predator death rate loosens their hold, and the gap between the two states shrinks.

**The starfish.** At Mukkaw Bay the ochre star, Pisaster ochraceus, eats the California mussel. From 1963 Paine kept one stretch of shore free of starfish and left a nearby stretch alone. In his 1966 paper he reported that the cleared shore went from 15 species to 8. Mussels and goose barnacles spread over space that algae, limpets, chitons and others had used. In 1969 he called it a keystone, after the top stone that holds an arch together.

**Otters and kelp.** After sea otters were protected in 1911 they came back to some islands and not others, a natural experiment in the western Aleutians. In their 1974 paper in Science they compared Amchitka, where otters were plentiful, with Shemya, where they were absent. Around Amchitka kelp formed thick forests and urchins were small and scarce. Around Shemya urchins were large and crowded and kelp was sparse. In the 1990s otters fell sharply; Estes and colleagues reported in 1998 that killer whales had likely started eating them.

**Yellowstone.** In January 1995, 14 wolves from Canada were released in the park, and 17 more followed in 1996. The population grew quickly. The popular story comes largely from William Ripple, Robert Beschta and colleagues, who reported young willow and aspen escaping browsing in some places. Part of their explanation was a "landscape of fear": elk avoid spots where wolves can catch them. John Laundré and colleagues had applied that phrase to Yellowstone's elk in 2001.

Other teams found weaker or mixed effects. Kauffman, Brodie and Jules (2010) found that aspen did not do better where wolf risk was high. Middleton and colleagues (2013) found that wolves had small effects on elk east of the park. Marshall, Hobbs and Cooper (2013) showed that low water tables can keep willows short even without browsing; willows grew tall with fences plus mock dams. A 2022 study by Brice and colleagues argued that measuring only the tallest young aspen in each stand made recovery look stronger than it was. Each side has replied to the other, and the debate continues.

The game rates each link of the story: wolves eat elk, measured but with several causes; fear moves the elk, disputed; willow and aspen grow, mixed results; beavers return, few data; rivers change, slow and uncertain.

A 2014 short film, How Wolves Change Rivers, narrated by the writer George Monbiot, made the story widely known. Several ecologists have said it presented an open question as settled.

**Strength of evidence.** Experiments that remove a predator, like Paine's, give the clearest evidence. Natural comparisons, like Estes and Palmisano's islands, are strong too. Large, open landscapes like Yellowstone are hardest, because many things change at once and no one can run a control.

### Key numbers

- **70 → 40:** plants in the model when the predator is removed; grazers double from 15 to 30.
- **15:** the grazer level the predators pin, d/(cb).
- **15 → 8:** species on Paine's starfish-free shore, as he reported in 1966.
- **About 30%:** the mussel cover the starfish keeps in the game's beach.
- **14 and 17:** wolves released in Yellowstone in 1995 and 1996.

## What you can try in the game

**Chapter 0, Origins.** Read the timeline from Leopold in 1949 to the wolves' return in 1995.

**Chapter 1, Three levels.** Press Remove the wolves and watch grazers climb and plants fall, then Bring wolves back and see the chain swing back. Move the wolf death rate slider, which starts at 0.15, and watch the gap between the two states shrink.

**Chapter 2, The starfish.** A grid of squares stands for the shore. Press Pry off the starfish and count the species lost as mussels spread, then Put starfish back. The model ends at 8 species to echo Paine's count, and lost species do not return.

**Chapter 3, Otters and kelp.** Remove the otters and watch urchins rise and kelp fall, bring them back, or press Killer whales hunt otters to raise the otter death rate.

**Chapter 4, Yellowstone.** Remove or return the wolves, and move two sliders: how much fear keeps elk off the banks, and the water table height. Willow height responds. Try setting fear to zero, or lowering the water. Switch each link between The popular story and What studies found.

**Chapter 5, What it means.** A summary of the three cases, ranked by how clear the evidence is.

## Common mistakes

- **"Wolves alone shrank the elk herd."** The northern elk herd did fall steeply after 1995, and wolves were one cause. Hunting outside the park, drought, bears and cougars also took elk, and studies weigh these differently.
- **"It is settled that wolves changed Yellowstone's rivers."** That link is slow and uncertain, and the fear link is disputed. The debate continues.
- **"All trophic cascades rest on the same evidence."** Paine's removal experiment and the otter islands are much clearer than Yellowstone, where no one can run a control.
- **"Bringing a predator back puts everything back."** In the game's beach, lost species do not return when the starfish returns, and real urchin barrens can persist even after otters return.

## What we don't know or simplified

- Each level is one number. Real webs have many species, and some animals eat at several levels.
- No seasons, weather, disease, chance or space. Every run of the game gives the same result.
- Fear is not in the chapter 1 model; predators act only by eating. The Yellowstone sliders are a sketch of competing ideas, not a measurement.
- The rates are chosen to show the pattern, not fitted to field data. Units are arbitrary.
- The starfish model's species list and rates are illustrative, not Paine's data.

## Sources

- Leopold, A. (1949). A Sand County Almanac. Oxford University Press. Essay "Thinking Like a Mountain".
- Hairston, N. G., Smith, F. E. & Slobodkin, L. B. (1960). Community structure, population control, and competition. American Naturalist.
- Paine, R. T. (1966). Food web complexity and species diversity. American Naturalist.
- Paine, R. T. (1969). A note on trophic complexity and community stability. American Naturalist.
- Paine, R. T. (1980). Food webs: linkage, interaction strength and community infrastructure. Journal of Animal Ecology.
- Estes, J. A. & Palmisano, J. F. (1974). Sea otters: their role in structuring nearshore communities. Science.
- Estes, J. A., Tinker, M. T., Williams, T. M. & Doak, D. F. (1998). Killer whale predation on sea otters linking oceanic and nearshore ecosystems. Science.
- Ripple, W. J. & Beschta, R. L. (2004). Wolves and the ecology of fear: can predation risk structure ecosystems? BioScience.
- Kauffman, M. J., Brodie, J. F. & Jules, E. S. (2010). Are wolves saving Yellowstone's aspen? Ecology.
- Middleton, A. D. et al. (2013). Linking anti-predator behaviour to prey demography reveals limited risk effects of an actively hunting large carnivore. Ecology Letters.
- Marshall, K. N., Hobbs, N. T. & Cooper, D. J. (2013). Stream hydrology limits recovery of riparian ecosystems after wolf reintroduction. Proceedings of the Royal Society B.
- Brice, E. M., Larsen, E. J. & MacNulty, D. R. (2022). Sampling bias exaggerates a textbook example of a trophic cascade. Ecology Letters.

## Customize prompt

Make an 8–10 minute episode for curious listeners aged 12 and up. Open with Paine prying starfish off a shore from 1963. Explain the simple version (wolves eat elk, elk eat willows) before the advanced one (models, otters, Yellowstone evidence). Use the key numbers: 15 to 8 species, 70 to 40 plants, 14 wolves in 1995. Correct the mistakes, especially that the rivers story is settled. Give no verdict on Yellowstone. Close by inviting listeners to open the game and try chapter 4, Yellowstone.
