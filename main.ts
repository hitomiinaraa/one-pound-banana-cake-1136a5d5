// A calm detail can steady the whole frame.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `BANANA POUND CAKE
1 lb (454 g) flour; 1 lb (454 g) soft butter; 1 lb (454 g) sugar; 1 lb (454 g) eggs (8-9 large); 1 lb (454 g) very ripe bananas (peeled). Plus 1 tsp baking powder, 1 tsp vanilla.
10-in tube pan, greased. Oven 170°C/325°F.
1 Cream butter+sugar 3-4 min till pale/fluffy.
2 Beat in eggs 1 by 1, 30 sec each; add vanilla.
3 Mash bananas chunky; fold in.
4 Fold in flour, baking powder till just mixed, no white streaks.
5 Fill pan, smooth top. Bake 60-70 min till deep golden, springy, skewer clean. Cool 15 min in pan, then rack. Moist tender crumb, warm caramel-banana aroma.
Variations (keep five pounds): A Walnut-cinnamon: 80 g toasted walnuts, 1 tsp cinnamon. B Choc-orange: 80 g choc chips, zest 1 orange.
Tips: 1 Moist: stop at first clean skewer; overbaking dries crumb. 2 Even rise: room-temp butter/eggs, gentle folding prevent curdling/sinking. 3 Flavour: black-ripe bananas are strongest; roast pale ones 10 min at 180°C till skins blacken.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
