import { DataSource } from 'typeorm';
import { Character } from '../../modules/characters/character.entity';
import { Film } from '../../modules/films/film.entity';
import { Planet } from '../../modules/planets/planet.entity';
import { Species } from '../../modules/species/species.entity';
import { Starship } from '../../modules/starships/starship.entity';
import { Vehicle } from '../../modules/vehicles/vehicle.entity';

// ---------------------------------------------------------------------------
// Planets — 62 entries
// ---------------------------------------------------------------------------
const PLANETS = [
  { name: 'Tatooine', rotationPeriod: '23', orbitalPeriod: '304', diameter: '10465', climate: 'arid', gravity: '1 standard', terrain: 'desert', surfaceWater: '1', population: '200000' },
  { name: 'Alderaan', rotationPeriod: '24', orbitalPeriod: '364', diameter: '12500', climate: 'temperate', gravity: '1 standard', terrain: 'grasslands, mountains', surfaceWater: '40', population: '2000000000' },
  { name: 'Yavin IV', rotationPeriod: '24', orbitalPeriod: '4818', diameter: '10200', climate: 'temperate, tropical', gravity: '1 standard', terrain: 'jungle, rainforests', surfaceWater: '8', population: '1000' },
  { name: 'Hoth', rotationPeriod: '23', orbitalPeriod: '549', diameter: '7200', climate: 'frozen', gravity: '1.1 standard', terrain: 'tundra, ice caves, mountain ranges', surfaceWater: '100', population: 'unknown' },
  { name: 'Dagobah', rotationPeriod: '23', orbitalPeriod: '341', diameter: '8900', climate: 'murky', gravity: 'N/A', terrain: 'swamp, jungles', surfaceWater: '8', population: 'unknown' },
  { name: 'Bespin', rotationPeriod: '12', orbitalPeriod: '5110', diameter: '118000', climate: 'temperate', gravity: '1.5 standard', terrain: 'gas giant', surfaceWater: '0', population: '6000000' },
  { name: 'Endor', rotationPeriod: '18', orbitalPeriod: '402', diameter: '4900', climate: 'temperate', gravity: '0.85 standard', terrain: 'forests, mountains, lakes', surfaceWater: '8', population: '30000000' },
  { name: 'Naboo', rotationPeriod: '26', orbitalPeriod: '312', diameter: '12120', climate: 'temperate', gravity: '1 standard', terrain: 'grassy hills, swamps, forests, mountains', surfaceWater: '12', population: '4500000000' },
  { name: 'Coruscant', rotationPeriod: '24', orbitalPeriod: '368', diameter: '12240', climate: 'temperate', gravity: '1 standard', terrain: 'cityscape, mountains', surfaceWater: 'unknown', population: '1000000000000' },
  { name: 'Kamino', rotationPeriod: '27', orbitalPeriod: '463', diameter: '19720', climate: 'temperate', gravity: '1 standard', terrain: 'ocean', surfaceWater: '100', population: '1000000000' },
  { name: 'Geonosis', rotationPeriod: '30', orbitalPeriod: '256', diameter: '11370', climate: 'temperate, arid', gravity: '0.9 standard', terrain: 'rock, desert, mountain, barren', surfaceWater: '5', population: '100000000000' },
  { name: 'Mustafar', rotationPeriod: '36', orbitalPeriod: '412', diameter: '4200', climate: 'hot', gravity: '1 standard', terrain: 'volcanoes, lava rivers, mountains, caves', surfaceWater: '0', population: '20000' },
  { name: 'Kashyyyk', rotationPeriod: '26', orbitalPeriod: '381', diameter: '12765', climate: 'tropical', gravity: '1 standard', terrain: 'jungle, forests, lakes, rivers', surfaceWater: '60', population: '45000000' },
  { name: 'Corellia', rotationPeriod: '25', orbitalPeriod: '329', diameter: '11000', climate: 'temperate', gravity: '1 standard', terrain: 'plains, urban, hills, forests', surfaceWater: '70', population: '3000000000' },
  { name: 'Rodia', rotationPeriod: '29', orbitalPeriod: '305', diameter: '7549', climate: 'hot', gravity: '1 standard', terrain: 'jungles, oceans, urban, swamps', surfaceWater: '60', population: '1300000000' },
  { name: 'Jakku', rotationPeriod: '26', orbitalPeriod: '318', diameter: '6400', climate: 'arid', gravity: '1 standard', terrain: 'deserts, rock formations', surfaceWater: 'unknown', population: 'unknown' },
  { name: "D'Qar", rotationPeriod: '23', orbitalPeriod: '483', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'forests, oceans, hills, mountains', surfaceWater: 'unknown', population: 'none' },
  { name: 'Ahch-To', rotationPeriod: '27', orbitalPeriod: '378', diameter: 'unknown', climate: 'oceanic', gravity: '1 standard', terrain: 'island, ocean', surfaceWater: '80', population: 'unknown' },
  { name: 'Crait', rotationPeriod: '27', orbitalPeriod: '394', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'salt flats, caverns', surfaceWater: 'unknown', population: 'none' },
  { name: 'Exegol', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'stormy', gravity: '1 standard', terrain: 'rock formations, craters', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Mandalore', rotationPeriod: '19', orbitalPeriod: '366', diameter: '9600', climate: 'temperate', gravity: '1 standard', terrain: 'deserts, urban ruins', surfaceWater: 'unknown', population: '4000000' },
  { name: 'Chandrila', rotationPeriod: '20', orbitalPeriod: '368', diameter: '13500', climate: 'temperate', gravity: '1 standard', terrain: 'plains, forests', surfaceWater: 'unknown', population: '1200000000' },
  { name: 'Stewjon', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'plains, rolling hills', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Haruun Kal', rotationPeriod: '25', orbitalPeriod: '383', diameter: '10120', climate: 'hot', gravity: '1 standard', terrain: 'toxic gas plateaus, highland jungle', surfaceWater: '45', population: '705300' },
  { name: 'Serenno', rotationPeriod: '26', orbitalPeriod: '360', diameter: '13000', climate: 'temperate', gravity: '1 standard', terrain: 'hills, forests, cities', surfaceWater: '27', population: '22000000' },
  { name: 'Concord Dawn', rotationPeriod: '25', orbitalPeriod: '365', diameter: '10000', climate: 'arid', gravity: '1 standard', terrain: 'rocky deserts, canyons', surfaceWater: '3', population: 'unknown' },
  { name: 'Shili', rotationPeriod: '24', orbitalPeriod: '304', diameter: '17000', climate: 'temperate', gravity: '1 standard', terrain: 'savanna, forests, seas of grass', surfaceWater: '30', population: 'unknown' },
  { name: 'Dorin', rotationPeriod: '22', orbitalPeriod: '409', diameter: '13400', climate: 'unknown', gravity: '1 standard', terrain: 'unknown', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Glee Anselm', rotationPeriod: '33', orbitalPeriod: '206', diameter: '15600', climate: 'temperate, tropical', gravity: '1 standard', terrain: 'lakes, islands, swamps, seas', surfaceWater: '80', population: '500000000' },
  { name: 'Cerea', rotationPeriod: '27', orbitalPeriod: '386', diameter: '14920', climate: 'temperate', gravity: '1 standard', terrain: 'fertile plains', surfaceWater: '20', population: '450000000' },
  { name: 'Dathomir', rotationPeriod: '24', orbitalPeriod: '491', diameter: '10480', climate: 'temperate', gravity: '0.9 standard', terrain: 'forests, swamps, mountains', surfaceWater: 'unknown', population: '6200' },
  { name: 'Ryloth', rotationPeriod: '30', orbitalPeriod: '305', diameter: '10600', climate: 'temperate, arid, subarctic', gravity: '1 standard', terrain: 'mountains, valleys, deserts, tundra', surfaceWater: '5', population: '1500000000' },
  { name: 'Mon Cala', rotationPeriod: '21', orbitalPeriod: '398', diameter: '11030', climate: 'temperate', gravity: '1 standard', terrain: 'oceans, reefs, ice caps', surfaceWater: '100', population: '27000000000' },
  { name: 'Nal Hutta', rotationPeriod: '87', orbitalPeriod: '413', diameter: '12150', climate: 'temperate', gravity: '1 standard', terrain: 'urban, swamps, bogs', surfaceWater: 'unknown', population: '7000000000' },
  { name: 'Iridonia', rotationPeriod: '29', orbitalPeriod: '413', diameter: '11320', climate: 'arid', gravity: '1 standard', terrain: 'rough terrain, plains', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Felucia', rotationPeriod: '34', orbitalPeriod: '231', diameter: '9100', climate: 'hot, humid', gravity: '0.9 standard', terrain: 'jungle, fungal forests', surfaceWater: 'unknown', population: '8500000' },
  { name: 'Utapau', rotationPeriod: '27', orbitalPeriod: '351', diameter: '12900', climate: 'temperate, arid', gravity: '1 standard', terrain: 'scrublands, sinkholes, plains, seas', surfaceWater: '0.9', population: '95000000' },
  { name: 'Mygeeto', rotationPeriod: '12', orbitalPeriod: '167', diameter: '10088', climate: 'frigid', gravity: '1 standard', terrain: 'glaciers, crystalline plains', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Saleucami', rotationPeriod: '26', orbitalPeriod: '392', diameter: '14920', climate: 'hot', gravity: '1 standard', terrain: 'caves, deserts, scrublands, wetlands', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Takodana', rotationPeriod: '22', orbitalPeriod: '344', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'forests, lakes, rivers', surfaceWater: '50', population: 'unknown' },
  { name: 'Hosnian Prime', rotationPeriod: '20', orbitalPeriod: '368', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'urban, plains', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Scarif', rotationPeriod: '24', orbitalPeriod: '312', diameter: 'unknown', climate: 'tropical', gravity: '1 standard', terrain: 'beaches, tropical forests', surfaceWater: '60', population: 'none' },
  { name: 'Jedha', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: '11062', climate: 'cold', gravity: '0.8 standard', terrain: 'desert, rocky canyons, ancient ruins', surfaceWater: 'unknown', population: 'unknown' },
  { name: "Lah'mu", rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'black sand beaches, plains', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Eadu', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'stormy', gravity: '1 standard', terrain: 'rocky cliffs, mountains', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Kessel', rotationPeriod: '26', orbitalPeriod: '322', diameter: '4200', climate: 'artificially-maintained', gravity: '0.975 standard', terrain: 'rocky deserts, spice mines', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Mimban', rotationPeriod: '25', orbitalPeriod: '312', diameter: '6400', climate: 'murky', gravity: '1 standard', terrain: 'swamps, rain forests', surfaceWater: '70', population: 'unknown' },
  { name: 'Savareen', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'arid', gravity: '1 standard', terrain: 'deserts, coaxium refineries', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Pasaana', rotationPeriod: '22', orbitalPeriod: '348', diameter: 'unknown', climate: 'arid', gravity: '1 standard', terrain: 'deserts, canyons', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Kijimi', rotationPeriod: '23', orbitalPeriod: '396', diameter: 'unknown', climate: 'cold', gravity: '1 standard', terrain: 'mountainous, snowy', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Kef Bir', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'ocean, sea, waves', surfaceWater: '80', population: 'unknown' },
  { name: 'Nevarro', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'hot', gravity: '1 standard', terrain: 'volcanoes, lava flats, canyons', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Arvala-7', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'arid', gravity: '1 standard', terrain: 'desert plains', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Tython', rotationPeriod: '28', orbitalPeriod: '296', diameter: '12500', climate: 'temperate', gravity: '1 standard', terrain: 'forests, mountains, rivers', surfaceWater: '35', population: 'none' },
  { name: 'Sorgan', rotationPeriod: 'unknown', orbitalPeriod: 'unknown', diameter: 'unknown', climate: 'temperate', gravity: '1 standard', terrain: 'forests, swamps', surfaceWater: 'unknown', population: 'unknown' },
  { name: 'Onderon', rotationPeriod: '25', orbitalPeriod: '378', diameter: '12240', climate: 'temperate', gravity: '1 standard', terrain: 'forests, jungles, cities', surfaceWater: '40', population: '40000000' },
  { name: 'Lothal', rotationPeriod: '23', orbitalPeriod: '349', diameter: '14971', climate: 'temperate', gravity: '1 standard', terrain: 'grasslands, urban, mountains', surfaceWater: '20', population: 'unknown' },
  { name: 'Dantooine', rotationPeriod: '25', orbitalPeriod: '378', diameter: '9830', climate: 'temperate', gravity: '1 standard', terrain: 'savannas, oceans, rivers', surfaceWater: 'unknown', population: '1000' },
  { name: 'Sullust', rotationPeriod: '20', orbitalPeriod: '263', diameter: '12780', climate: 'hot', gravity: '1 standard', terrain: 'volcanoes, rocky desert, lava rivers', surfaceWater: '5', population: '18500000000' },
  { name: 'Eriadu', rotationPeriod: '24', orbitalPeriod: '360', diameter: '13490', climate: 'polluted', gravity: '1 standard', terrain: 'heavily industrialized, urban', surfaceWater: 'unknown', population: '22000000000' },
  { name: 'Socorro', rotationPeriod: '20', orbitalPeriod: '284', diameter: '12900', climate: 'arid', gravity: '1 standard', terrain: 'deserts, rocky plains', surfaceWater: '0', population: '300000000' },
  { name: 'Malastare', rotationPeriod: '26', orbitalPeriod: '201', diameter: '18000', climate: 'arid, temperate', gravity: '1.56 standard', terrain: 'swamps, deserts, jungles, mountains', surfaceWater: 'unknown', population: '2000000000' },
  { name: 'Toydaria', rotationPeriod: '21', orbitalPeriod: '184', diameter: '7900', climate: 'temperate', gravity: '1 standard', terrain: 'swamps, lakes, rocky hills', surfaceWater: 'unknown', population: '11000000' },
];

// ---------------------------------------------------------------------------
// Species — 40 entries
// ---------------------------------------------------------------------------
const SPECIES_DATA = [
  { name: 'Human', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'caucasian, black, asian, hispanic', hairColors: 'blonde, brown, black, red', eyeColors: 'brown, blue, green, hazel, grey, amber', averageLifespan: '120', language: 'Galactic Basic', homeworld: 'Coruscant' },
  { name: 'Wookiee', classification: 'mammal', designation: 'sentient', averageHeight: '210', skinColors: 'gray', hairColors: 'black, brown, white', eyeColors: 'blue, green, yellow, brown, golden, red', averageLifespan: '400', language: 'Shyriiwook', homeworld: 'Kashyyyk' },
  { name: 'Droid', classification: 'artificial', designation: 'sentient', averageHeight: 'n/a', skinColors: 'n/a', hairColors: 'n/a', eyeColors: 'n/a', averageLifespan: 'indefinite', language: 'n/a', homeworld: null },
  { name: 'Rodian', classification: 'sentient', designation: 'sentient', averageHeight: '170', skinColors: 'green, blue', hairColors: 'n/a', eyeColors: 'black', averageLifespan: 'unknown', language: 'Galactic Basic', homeworld: 'Rodia' },
  { name: 'Hutt', classification: 'gastropod', designation: 'sentient', averageHeight: '300', skinColors: 'green, brown, tan', hairColors: 'n/a', eyeColors: 'yellow, red', averageLifespan: '1000', language: 'Huttese', homeworld: 'Nal Hutta' },
  { name: "Yoda's species", classification: 'mammal', designation: 'sentient', averageHeight: '66', skinColors: 'green, yellow', hairColors: 'brown, white', eyeColors: 'brown, green, yellow', averageLifespan: '900', language: 'Galactic Basic', homeworld: null },
  { name: "Twi'lek", classification: 'mammal', designation: 'sentient', averageHeight: '200', skinColors: 'orange, yellow, blue, green, pink, purple, tan', hairColors: 'none', eyeColors: 'blue, brown, orange, pink', averageLifespan: 'unknown', language: 'Ryl', homeworld: 'Ryloth' },
  { name: 'Togruta', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'red, white, orange, yellow, blue, purple', hairColors: 'none', eyeColors: 'red, orange, yellow, green, blue, black', averageLifespan: 'unknown', language: 'Togruti', homeworld: 'Shili' },
  { name: 'Gungan', classification: 'amphibian', designation: 'sentient', averageHeight: '190', skinColors: 'brown, grey', hairColors: 'none', eyeColors: 'orange', averageLifespan: 'unknown', language: 'Gungan basic', homeworld: 'Naboo' },
  { name: 'Zabrak', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'pale, brown, red, orange, yellow', hairColors: 'black', eyeColors: 'brown, orange', averageLifespan: 'unknown', language: 'Zabraki', homeworld: 'Iridonia' },
  { name: 'Mirialan', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'yellow, green', hairColors: 'black, brown', eyeColors: 'blue, green', averageLifespan: 'unknown', language: 'Mirialan', homeworld: null },
  { name: 'Mon Calamari', classification: 'amphibian', designation: 'sentient', averageHeight: '160', skinColors: 'red, mottled pink', hairColors: 'none', eyeColors: 'yellow', averageLifespan: 'unknown', language: 'Mon Calamarian', homeworld: 'Mon Cala' },
  { name: 'Cerean', classification: 'mammal', designation: 'sentient', averageHeight: '200', skinColors: 'pale pink', hairColors: 'red, blond, black, white', eyeColors: 'hazel', averageLifespan: 'unknown', language: 'Cerean', homeworld: 'Cerea' },
  { name: 'Nautolan', classification: 'amphibian', designation: 'sentient', averageHeight: '180', skinColors: 'green, blue', hairColors: 'none', eyeColors: 'black', averageLifespan: 'unknown', language: 'Nautila', homeworld: 'Glee Anselm' },
  { name: 'Kel Dor', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'peach, orange, red', hairColors: 'none', eyeColors: 'black, silver', averageLifespan: 'unknown', language: 'Kel Dor', homeworld: 'Dorin' },
  { name: 'Ewok', classification: 'mammal', designation: 'sentient', averageHeight: '100', skinColors: 'brown, black', hairColors: 'brown, black, grey, white', eyeColors: 'orange, brown', averageLifespan: 'unknown', language: 'Ewokese', homeworld: 'Endor' },
  { name: 'Jawa', classification: 'mammal', designation: 'sentient', averageHeight: '100', skinColors: 'brown, tan', hairColors: 'none', eyeColors: 'yellow', averageLifespan: 'unknown', language: 'Jawaese', homeworld: 'Tatooine' },
  { name: 'Tusken Raider', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'brown', hairColors: 'none', eyeColors: 'unknown', averageLifespan: 'unknown', language: 'Tusken', homeworld: 'Tatooine' },
  { name: 'Neimoidian', classification: 'mammal', designation: 'sentient', averageHeight: '190', skinColors: 'green-grey', hairColors: 'none', eyeColors: 'red', averageLifespan: 'unknown', language: 'Neimoidian', homeworld: null },
  { name: 'Kaminoan', classification: 'amphibian', designation: 'sentient', averageHeight: '220', skinColors: 'grey, pale', hairColors: 'none', eyeColors: 'grey, black', averageLifespan: 'unknown', language: 'Kaminoan', homeworld: 'Kamino' },
  { name: 'Geonosian', classification: 'insectoid', designation: 'sentient', averageHeight: '178', skinColors: 'green, brown', hairColors: 'none', eyeColors: 'yellow, green', averageLifespan: 'unknown', language: 'Geonosian', homeworld: 'Geonosis' },
  { name: 'Sullustan', classification: 'mammal', designation: 'sentient', averageHeight: '160', skinColors: 'pale', hairColors: 'none', eyeColors: 'black', averageLifespan: 'unknown', language: 'Sullustese', homeworld: 'Sullust' },
  { name: 'Trandoshan', classification: 'reptile', designation: 'sentient', averageHeight: '190', skinColors: 'green, brown', hairColors: 'none', eyeColors: 'orange, yellow', averageLifespan: 'unknown', language: 'Dosh', homeworld: null },
  { name: 'Ithorian', classification: 'mammal', designation: 'sentient', averageHeight: '190', skinColors: 'green, tan, brown', hairColors: 'none', eyeColors: 'green, red', averageLifespan: 'unknown', language: 'Ithorian', homeworld: null },
  { name: 'Toydarian', classification: 'mammal', designation: 'sentient', averageHeight: '120', skinColors: 'blue, green, grey', hairColors: 'none', eyeColors: 'yellow', averageLifespan: 'unknown', language: 'Toydarian', homeworld: 'Toydaria' },
  { name: 'Dug', classification: 'mammal', designation: 'sentient', averageHeight: '100', skinColors: 'grey, brown', hairColors: 'none', eyeColors: 'yellow, red', averageLifespan: 'unknown', language: 'Dug', homeworld: 'Malastare' },
  { name: 'Dathomirian', classification: 'mammal', designation: 'sentient', averageHeight: '175', skinColors: 'white, red, black', hairColors: 'black, white', eyeColors: 'yellow, red', averageLifespan: 'unknown', language: 'Galactic Basic', homeworld: 'Dathomir' },
  { name: 'Weequay', classification: 'humanoid', designation: 'sentient', averageHeight: '180', skinColors: 'brown, tan, grey', hairColors: 'none', eyeColors: 'brown, black', averageLifespan: 'unknown', language: 'Sriluurian', homeworld: null },
  { name: 'Bith', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'pale, grey', hairColors: 'none', eyeColors: 'black', averageLifespan: 'unknown', language: 'Bith', homeworld: null },
  { name: 'Gamorrean', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'green', hairColors: 'none', eyeColors: 'red, orange', averageLifespan: 'unknown', language: 'Gamorrean', homeworld: null },
  { name: 'Ugnaught', classification: 'mammal', designation: 'sentient', averageHeight: '100', skinColors: 'pink', hairColors: 'white', eyeColors: 'unknown', averageLifespan: 'unknown', language: 'Ugnaughts', homeworld: null },
  { name: 'Gran', classification: 'mammal', designation: 'sentient', averageHeight: '163', skinColors: 'tan', hairColors: 'none', eyeColors: 'amber', averageLifespan: 'unknown', language: 'Gran', homeworld: null },
  { name: 'Besalisk', classification: 'mammal', designation: 'sentient', averageHeight: '180', skinColors: 'brown', hairColors: 'none', eyeColors: 'yellow', averageLifespan: 'unknown', language: 'Besalisk', homeworld: null },
  { name: 'Clawdite', classification: 'reptile', designation: 'sentient', averageHeight: '170', skinColors: 'yellow-green', hairColors: 'none', eyeColors: 'yellow', averageLifespan: 'unknown', language: 'Clawdite', homeworld: null },
  { name: 'Pantoran', classification: 'mammal', designation: 'sentient', averageHeight: '177', skinColors: 'blue', hairColors: 'brown, black, blonde, white', eyeColors: 'gold, yellow, orange', averageLifespan: 'unknown', language: 'Galactic Basic', homeworld: null },
  { name: 'Anzellan', classification: 'mammal', designation: 'sentient', averageHeight: '25', skinColors: 'brown', hairColors: 'none', eyeColors: 'black', averageLifespan: 'unknown', language: 'Anzellan', homeworld: null },
  { name: 'Lasat', classification: 'mammal', designation: 'sentient', averageHeight: '210', skinColors: 'grey, purple', hairColors: 'none', eyeColors: 'green, orange', averageLifespan: 'unknown', language: 'Lasat', homeworld: null },
  { name: 'Ardennian', classification: 'primate', designation: 'sentient', averageHeight: '100', skinColors: 'brown, grey', hairColors: 'none', eyeColors: 'black', averageLifespan: 'unknown', language: 'Ardennian', homeworld: null },
  { name: 'Kaleesh', classification: 'reptile', designation: 'sentient', averageHeight: '170', skinColors: 'orange-red', hairColors: 'none', eyeColors: 'yellow', averageLifespan: 'unknown', language: 'Kaleesh', homeworld: null },
  { name: 'Maz Kanata species', classification: 'unknown', designation: 'sentient', averageHeight: '110', skinColors: 'orange', hairColors: 'none', eyeColors: 'green', averageLifespan: 'over 1000', language: 'Galactic Basic', homeworld: null },
];

// ---------------------------------------------------------------------------
// Starships — 32 entries
// ---------------------------------------------------------------------------
const STARSHIPS_DATA = [
  { name: 'CR90 corvette', model: 'CR90 corvette', manufacturer: 'Corellian Engineering Corporation', costInCredits: '3500000', length: '150', maxAtmospheringSpeed: '950', crew: '30-165', passengers: '600', cargoCapacity: '3000000', consumables: '1 year', hyperdriveRating: '2.0', mglt: '60', starshipClass: 'Corvette' },
  { name: 'Star Destroyer', model: 'Imperial I-class Star Destroyer', manufacturer: 'Kuat Drive Yards', costInCredits: '150000000', length: '1600', maxAtmospheringSpeed: 'n/a', crew: '47060', passengers: 'n/a', cargoCapacity: '36000000', consumables: '2 years', hyperdriveRating: '2.0', mglt: '60', starshipClass: 'Star Destroyer' },
  { name: 'Millennium Falcon', model: 'YT-1300f light freighter', manufacturer: 'Corellian Engineering Corporation', costInCredits: '100000', length: '34.37', maxAtmospheringSpeed: '1050', crew: '4', passengers: '6', cargoCapacity: '100000', consumables: '2 months', hyperdriveRating: '0.5', mglt: '75', starshipClass: 'Light freighter' },
  { name: 'Y-wing', model: 'BTL Y-wing', manufacturer: 'Koensayr Manufacturing', costInCredits: '134999', length: '14', maxAtmospheringSpeed: '1000', crew: '2', passengers: '0', cargoCapacity: '110', consumables: '1 week', hyperdriveRating: '1.0', mglt: '80', starshipClass: 'Assault starfighter' },
  { name: 'X-wing', model: 'T-65 X-wing', manufacturer: 'Incom Corporation', costInCredits: '149999', length: '12.5', maxAtmospheringSpeed: '1050', crew: '1', passengers: '0', cargoCapacity: '110', consumables: '1 week', hyperdriveRating: '1.0', mglt: '100', starshipClass: 'Starfighter' },
  { name: 'TIE Advanced x1', model: 'Twin Ion Engine Advanced x1', manufacturer: 'Sienar Fleet Systems', costInCredits: 'unknown', length: '9.2', maxAtmospheringSpeed: '1200', crew: '1', passengers: '0', cargoCapacity: '150', consumables: '5 days', hyperdriveRating: '1.0', mglt: '105', starshipClass: 'Starfighter' },
  { name: 'Executor', model: 'Executor-class star dreadnought', manufacturer: 'Kuat Drive Yards, Fondor Shipyards', costInCredits: '1143350000', length: '19000', maxAtmospheringSpeed: 'n/a', crew: '279144', passengers: '38000', cargoCapacity: '250000000', consumables: '6 years', hyperdriveRating: '2.0', mglt: '40', starshipClass: 'Star dreadnought' },
  { name: 'Slave I', model: 'Firespray-31-class patrol and attack craft', manufacturer: 'Kuat Systems Engineering', costInCredits: 'unknown', length: '21.5', maxAtmospheringSpeed: '1000', crew: '1', passengers: '6', cargoCapacity: '70000', consumables: '1 month', hyperdriveRating: '3.0', mglt: '70', starshipClass: 'Patrol craft' },
  { name: 'Tantive IV', model: 'CR90 corvette', manufacturer: 'Corellian Engineering Corporation', costInCredits: '3500000', length: '150', maxAtmospheringSpeed: '950', crew: '46', passengers: '600', cargoCapacity: '3000000', consumables: '1 year', hyperdriveRating: '2.0', mglt: '60', starshipClass: 'Corvette' },
  { name: 'Naboo Royal Starship', model: 'J-type 327 Nubian royal starship', manufacturer: 'Theed Palace Space Vessel Engineering Corps, Nubia Star Drives', costInCredits: 'unknown', length: '76', maxAtmospheringSpeed: '920', crew: '8', passengers: 'unknown', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '1.8', mglt: 'unknown', starshipClass: 'Yacht' },
  { name: 'Naboo N-1 starfighter', model: 'N-1 starfighter', manufacturer: 'Theed Palace Space Vessel Engineering Corps', costInCredits: '200000', length: '11', maxAtmospheringSpeed: '1100', crew: '1', passengers: '0', cargoCapacity: '65', consumables: 'unknown', hyperdriveRating: '1.0', mglt: 'unknown', starshipClass: 'Starfighter' },
  { name: 'Venator-class Star Destroyer', model: 'Venator-class Star Destroyer', manufacturer: 'Kuat Drive Yards', costInCredits: '59000000', length: '1137', maxAtmospheringSpeed: '975', crew: '7400', passengers: '2000', cargoCapacity: '36000000', consumables: '2 years', hyperdriveRating: '1.0', mglt: 'unknown', starshipClass: 'Star Destroyer' },
  { name: 'Home One', model: 'MC80 Liberty type Star Cruiser', manufacturer: 'Mon Calamari shipyards', costInCredits: 'unknown', length: '1300', maxAtmospheringSpeed: 'n/a', crew: '5400', passengers: '1200', cargoCapacity: 'unknown', consumables: '2 years', hyperdriveRating: '1.0', mglt: '60', starshipClass: 'Star Cruiser' },
  { name: 'Razor Crest', model: 'ST-70 Assault Ship', manufacturer: 'Kuat Drive Yards', costInCredits: 'unknown', length: '14.5', maxAtmospheringSpeed: '1000', crew: '1', passengers: '4', cargoCapacity: 'unknown', consumables: '4 months', hyperdriveRating: '2.0', mglt: 'unknown', starshipClass: 'Gunship' },
  { name: 'T-70 X-wing', model: 'T-70 X-wing fighter', manufacturer: 'Incom-FreiTek', costInCredits: 'unknown', length: '12.49', maxAtmospheringSpeed: '1050', crew: '1', passengers: '0', cargoCapacity: '110', consumables: '1 week', hyperdriveRating: '1.0', mglt: '100', starshipClass: 'Starfighter' },
  { name: 'A-wing', model: 'RZ-1 A-wing interceptor', manufacturer: 'Alliance Underground Engineering, Incom Corporation', costInCredits: '175000', length: '9.6', maxAtmospheringSpeed: '1300', crew: '1', passengers: '0', cargoCapacity: '40', consumables: '1 week', hyperdriveRating: '1.0', mglt: '120', starshipClass: 'Starfighter' },
  { name: 'B-wing', model: 'A/SF-01 B-wing starfighter', manufacturer: 'Slayn & Korpil', costInCredits: '220000', length: '16.9', maxAtmospheringSpeed: '950', crew: '1', passengers: '0', cargoCapacity: '45', consumables: '1 week', hyperdriveRating: '2.0', mglt: '91', starshipClass: 'Assault starfighter' },
  { name: 'TIE Interceptor', model: 'Twin Ion Engine Interceptor', manufacturer: 'Sienar Fleet Systems', costInCredits: 'unknown', length: '9.6', maxAtmospheringSpeed: '1250', crew: '1', passengers: '0', cargoCapacity: '75', consumables: '2 days', hyperdriveRating: 'none', mglt: '110', starshipClass: 'Starfighter' },
  { name: 'TIE Bomber', model: 'TIE/sa bomber', manufacturer: 'Sienar Fleet Systems', costInCredits: 'unknown', length: '7.8', maxAtmospheringSpeed: '850', crew: '1', passengers: '0', cargoCapacity: '1000', consumables: '2 days', hyperdriveRating: 'none', mglt: '60', starshipClass: 'Bomber' },
  { name: 'Lambda-class shuttle', model: 'Lambda-class T-4a shuttle', manufacturer: 'Sienar Fleet Systems', costInCredits: '240000', length: '20', maxAtmospheringSpeed: '850', crew: '6', passengers: '20', cargoCapacity: '80000', consumables: '2 months', hyperdriveRating: '1.0', mglt: '15', starshipClass: 'Armed government transport' },
  { name: 'Nebulon-B escort frigate', model: 'EF76 Nebulon-B escort frigate', manufacturer: 'Kuat Drive Yards', costInCredits: '57000000', length: '300', maxAtmospheringSpeed: 'n/a', crew: '920', passengers: '75', cargoCapacity: '6000000', consumables: '2 years', hyperdriveRating: '2.0', mglt: '40', starshipClass: 'Escort frigate' },
  { name: 'Invisible Hand', model: 'Providence-class carrier/destroyer', manufacturer: 'Quarren Isolation League, Free Dac Volunteers Engineering Corps', costInCredits: 'unknown', length: '1088', maxAtmospheringSpeed: 'n/a', crew: '600', passengers: '300', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '1.5', mglt: 'unknown', starshipClass: 'Dreadnought' },
  { name: 'Delta-7 Aethersprite', model: 'Delta-7 Aethersprite-class light interceptor', manufacturer: 'Kuat Systems Engineering', costInCredits: '180000', length: '8', maxAtmospheringSpeed: '1150', crew: '1', passengers: '0', cargoCapacity: '60', consumables: 'unknown', hyperdriveRating: '1.0', mglt: 'unknown', starshipClass: 'Starfighter' },
  { name: 'Eta-2 Actis interceptor', model: 'Eta-2 Actis-class light interceptor', manufacturer: 'Kuat Systems Engineering', costInCredits: 'unknown', length: '5.47', maxAtmospheringSpeed: '1500', crew: '1', passengers: '0', cargoCapacity: '60', consumables: 'unknown', hyperdriveRating: '1.0', mglt: 'unknown', starshipClass: 'Starfighter' },
  { name: 'Hammerhead corvette', model: 'Sphyrna-class Hammerhead corvette', manufacturer: 'Corellian Engineering Corporation', costInCredits: 'unknown', length: '315', maxAtmospheringSpeed: 'n/a', crew: '230', passengers: '100', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '2.0', mglt: 'unknown', starshipClass: 'Corvette' },
  { name: 'U-wing', model: 'UT-60D U-wing starfighter/support craft', manufacturer: 'Incom Corporation', costInCredits: 'unknown', length: '24.98', maxAtmospheringSpeed: '950', crew: '2', passengers: '8', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '1.0', mglt: 'unknown', starshipClass: 'Starfighter/support craft' },
  { name: 'Profundity', model: 'MC75 Star Cruiser', manufacturer: 'Mon Calamari shipyards', costInCredits: 'unknown', length: '1204', maxAtmospheringSpeed: 'n/a', crew: '3225', passengers: '1200', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '1.0', mglt: 'unknown', starshipClass: 'Star Cruiser' },
  { name: 'Finalizer', model: 'Resurgent-class Star Destroyer', manufacturer: 'Kuat-Entralla Drive Yards', costInCredits: 'unknown', length: '2915.81', maxAtmospheringSpeed: 'n/a', crew: '190000', passengers: 'unknown', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '2.0', mglt: 'unknown', starshipClass: 'Star Destroyer' },
  { name: 'Supremacy', model: 'Mega-class Star Dreadnought', manufacturer: 'Kuat-Entralla Drive Yards', costInCredits: 'unknown', length: '60542.68', maxAtmospheringSpeed: 'n/a', crew: '2225000', passengers: 'unknown', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '1.0', mglt: 'unknown', starshipClass: 'Star Dreadnought' },
  { name: 'Ghost', model: 'VCX-100 light freighter', manufacturer: 'Corellian Engineering Corporation', costInCredits: 'unknown', length: '43.9', maxAtmospheringSpeed: '1025', crew: '2', passengers: '4', cargoCapacity: 'unknown', consumables: '2 months', hyperdriveRating: '2.0', mglt: 'unknown', starshipClass: 'Light freighter' },
  { name: 'Consular-class cruiser', model: 'Consular-class space cruiser', manufacturer: 'Corellian Engineering Corporation', costInCredits: '1000000', length: '115', maxAtmospheringSpeed: 'n/a', crew: '9', passengers: '16', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '1.5', mglt: 'unknown', starshipClass: 'Diplomatic cruiser' },
  { name: 'Resistance Bomber', model: 'MG-100 StarFortress SF-17', manufacturer: 'Slayn & Korpil', costInCredits: 'unknown', length: '58.59', maxAtmospheringSpeed: '650', crew: '6', passengers: '0', cargoCapacity: 'unknown', consumables: 'unknown', hyperdriveRating: '2.0', mglt: 'unknown', starshipClass: 'Bomber' },
];

// ---------------------------------------------------------------------------
// Vehicles — 30 entries
// ---------------------------------------------------------------------------
const VEHICLES_DATA = [
  { name: 'Sand Crawler', model: 'Digger Crawler', manufacturer: 'Corellia Mining Corporation', costInCredits: '150000', length: '36.8', maxAtmospheringSpeed: '30', crew: '46', passengers: '300', cargoCapacity: '50000', consumables: '2 months', vehicleClass: 'wheeled' },
  { name: 'T-16 skyhopper', model: 'T-16 skyhopper', manufacturer: 'Incom Corporation', costInCredits: '14500', length: '10.4', maxAtmospheringSpeed: '1200', crew: '1', passengers: '1', cargoCapacity: '50', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'X-34 landspeeder', model: 'X-34 landspeeder', manufacturer: 'SoroSuub Corporation', costInCredits: '10550', length: '3.4', maxAtmospheringSpeed: '250', crew: '1', passengers: '1', cargoCapacity: '5', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'TIE/LN starfighter', model: 'Twin Ion Engine/Ln Starfighter', manufacturer: 'Sienar Fleet Systems', costInCredits: '59995', length: '6.4', maxAtmospheringSpeed: '1200', crew: '1', passengers: '0', cargoCapacity: '65', consumables: '2 days', vehicleClass: 'starfighter' },
  { name: 'Snowspeeder', model: 'T-47 airspeeder', manufacturer: 'Incom Corporation', costInCredits: 'unknown', length: '5.3', maxAtmospheringSpeed: '650', crew: '2', passengers: '0', cargoCapacity: '10', consumables: 'none', vehicleClass: 'airspeeder' },
  { name: 'AT-AT', model: 'All Terrain Armored Transport', manufacturer: 'Kuat Drive Yards, Imperial Department of Military Research', costInCredits: 'unknown', length: '20', maxAtmospheringSpeed: '60', crew: '5', passengers: '40', cargoCapacity: '1000', consumables: 'unknown', vehicleClass: 'assault walker' },
  { name: 'AT-ST', model: 'All Terrain Scout Transport', manufacturer: 'Kuat Drive Yards, Imperial Department of Military Research', costInCredits: 'unknown', length: '2', maxAtmospheringSpeed: '90', crew: '2', passengers: '0', cargoCapacity: '200', consumables: 'none', vehicleClass: 'walker' },
  { name: 'Storm IV Twin-Pod cloud car', model: 'Storm IV Twin-Pod', manufacturer: 'Bespin Motors', costInCredits: '75000', length: '7', maxAtmospheringSpeed: '1500', crew: '2', passengers: '0', cargoCapacity: '10', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: '74-Z speeder bike', model: '74-Z speeder bike', manufacturer: 'Aratech Repulsor Company', costInCredits: '8000', length: '3', maxAtmospheringSpeed: '360', crew: '1', passengers: '1', cargoCapacity: '4', consumables: '1 day', vehicleClass: 'speeder' },
  { name: 'Sail barge', model: 'Modified Luxury Sail Barge', manufacturer: 'Ubrikkian Industries Custom Vehicle Division', costInCredits: '285000', length: '30', maxAtmospheringSpeed: '100', crew: '26', passengers: '500', cargoCapacity: '2000', consumables: 'unknown', vehicleClass: 'sail barge' },
  { name: 'LAAT/i gunship', model: 'Low Altitude Assault Transport/infantry', manufacturer: 'Rothana Heavy Engineering', costInCredits: 'unknown', length: '28.82', maxAtmospheringSpeed: '620', crew: '6', passengers: '30', cargoCapacity: '170', consumables: 'unknown', vehicleClass: 'gunship' },
  { name: 'AAT', model: 'Armored Assault Tank', manufacturer: 'Baktoid Armor Workshop', costInCredits: '200000', length: '9.75', maxAtmospheringSpeed: '55', crew: '4', passengers: '0', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'Podracer', model: 'Podracer', manufacturer: 'various', costInCredits: 'unknown', length: 'unknown', maxAtmospheringSpeed: '947', crew: '1', passengers: '0', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'AT-TE', model: 'All Terrain Tactical Enforcer', manufacturer: 'Rothana Heavy Engineering, Kuat Drive Yards', costInCredits: 'unknown', length: '13.2', maxAtmospheringSpeed: '60', crew: '6', passengers: '36', cargoCapacity: '10000', consumables: 'unknown', vehicleClass: 'walker' },
  { name: 'MTT', model: 'Multi-Troop Transport', manufacturer: 'Baktoid Armor Workshop', costInCredits: '35000', length: '31', maxAtmospheringSpeed: '35', crew: '4', passengers: '112', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'STAP', model: 'Single Trooper Aerial Platform', manufacturer: 'Baktoid Armor Workshop', costInCredits: '8000', length: '2', maxAtmospheringSpeed: '400', crew: '1', passengers: '0', cargoCapacity: 'none', consumables: 'none', vehicleClass: 'repulsorcraft' },
  { name: 'Flash speeder', model: 'Flash speeder', manufacturer: 'SoroSuub Corporation', costInCredits: 'unknown', length: '4.5', maxAtmospheringSpeed: '225', crew: '1', passengers: '1', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'BARC speeder', model: 'BARC speeder bike', manufacturer: 'Aratech Repulsor Company', costInCredits: 'unknown', length: '4.57', maxAtmospheringSpeed: '520', crew: '1', passengers: '1', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'speeder' },
  { name: 'Sith speeder', model: 'FC-20 speeder bike', manufacturer: 'Razalon', costInCredits: 'unknown', length: '1.47', maxAtmospheringSpeed: '634', crew: '1', passengers: '0', cargoCapacity: 'none', consumables: 'none', vehicleClass: 'speeder' },
  { name: 'Tsmeu-6 wheel bike', model: 'Tsmeu-6 personal wheel bike', manufacturer: 'Z-Gomot Ternbuell Guppat Corporation', costInCredits: '15000', length: '3.5', maxAtmospheringSpeed: '330', crew: '1', passengers: '1', cargoCapacity: '10', consumables: 'unknown', vehicleClass: 'wheeled' },
  { name: 'Clone turbo tank', model: 'HAVw A6 Juggernaut', manufacturer: 'Kuat Drive Yards', costInCredits: 'unknown', length: '49.4', maxAtmospheringSpeed: '160', crew: '12', passengers: '300', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'wheeled walker' },
  { name: 'AT-M6', model: 'All Terrain MegaCaliber Six', manufacturer: 'Kuat-Entralla Drive Yards', costInCredits: 'unknown', length: '36.18', maxAtmospheringSpeed: '67', crew: '6', passengers: '0', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'assault walker' },
  { name: 'Ski speeder', model: 'V-4X-D ski speeder', manufacturer: 'Resistance engineers', costInCredits: 'unknown', length: '5.77', maxAtmospheringSpeed: '500', crew: '1', passengers: '0', cargoCapacity: 'unknown', consumables: 'none', vehicleClass: 'airspeeder' },
  { name: 'Imperial hover tank', model: 'TX-225 GAVw Occupier combat assault tank', manufacturer: 'Rothana Heavy Engineering', costInCredits: 'unknown', length: '8.3', maxAtmospheringSpeed: '62', crew: '3', passengers: '0', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'Hailfire droid', model: 'IG-227 Hailfire-class droid tank', manufacturer: 'Haor Chall Engineering', costInCredits: 'unknown', length: '8.5', maxAtmospheringSpeed: '55', crew: '0', passengers: '0', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'repulsorcraft' },
  { name: 'Droid tri-fighter', model: 'tri-fighter', manufacturer: 'Colla Designs, Phlac-Arphocc Automata Industries', costInCredits: 'unknown', length: '5.63', maxAtmospheringSpeed: '1180', crew: '0', passengers: '0', cargoCapacity: 'none', consumables: 'none', vehicleClass: 'droid starfighter' },
  { name: 'Corporate Alliance tank droid', model: 'NR-N99 Persuader-class droid enforcer', manufacturer: 'Techno Union', costInCredits: 'unknown', length: '10.96', maxAtmospheringSpeed: '50', crew: '0', passengers: '0', cargoCapacity: 'unknown', consumables: 'unknown', vehicleClass: 'walker' },
  { name: 'Swoop bike', model: 'Mobquet Overracer', manufacturer: 'Mobquet Swoops and Speeders', costInCredits: '6000', length: '3.68', maxAtmospheringSpeed: '600', crew: '1', passengers: '0', cargoCapacity: '20', consumables: 'none', vehicleClass: 'speeder' },
  { name: 'Dewback', model: 'Dewback', manufacturer: 'n/a (biological)', costInCredits: 'n/a', length: '2', maxAtmospheringSpeed: '35', crew: '0', passengers: '0', cargoCapacity: 'none', consumables: 'unknown', vehicleClass: 'mount' },
  { name: 'Ronto', model: 'Ronto', manufacturer: 'n/a (biological)', costInCredits: 'n/a', length: '4', maxAtmospheringSpeed: '40', crew: '0', passengers: '0', cargoCapacity: '350', consumables: 'unknown', vehicleClass: 'mount' },
];

// ---------------------------------------------------------------------------
// Characters — 101 entries
// ---------------------------------------------------------------------------
const CHARACTERS_DATA = [
  // Original Trilogy
  { name: 'Luke Skywalker', height: '172', mass: '77', hairColor: 'blond', skinColor: 'fair', eyeColor: 'blue', birthYear: '19BBY', gender: 'male', homeworld: 'Tatooine', species: ['Human'], starships: ['X-wing', 'T-70 X-wing'], vehicles: ['Snowspeeder', 'X-34 landspeeder', 'T-16 skyhopper'] },
  { name: 'C-3PO', height: '167', mass: '75', hairColor: 'n/a', skinColor: 'gold', eyeColor: 'yellow', birthYear: '112BBY', gender: 'n/a', homeworld: 'Tatooine', species: ['Droid'], starships: [], vehicles: [] },
  { name: 'R2-D2', height: '96', mass: '32', hairColor: 'n/a', skinColor: 'white, blue', eyeColor: 'red', birthYear: '33BBY', gender: 'n/a', homeworld: 'Naboo', species: ['Droid'], starships: ['X-wing', 'Naboo N-1 starfighter'], vehicles: [] },
  { name: 'Darth Vader', height: '202', mass: '136', hairColor: 'none', skinColor: 'white', eyeColor: 'yellow', birthYear: '41.9BBY', gender: 'male', homeworld: 'Tatooine', species: ['Human'], starships: ['TIE Advanced x1', 'Executor'], vehicles: [] },
  { name: 'Leia Organa', height: '150', mass: '49', hairColor: 'brown', skinColor: 'light', eyeColor: 'brown', birthYear: '19BBY', gender: 'female', homeworld: 'Alderaan', species: ['Human'], starships: ['Tantive IV'], vehicles: [] },
  { name: 'Owen Lars', height: '178', mass: '120', hairColor: 'brown, grey', skinColor: 'light', eyeColor: 'blue', birthYear: '52BBY', gender: 'male', homeworld: 'Tatooine', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Beru Whitesun Lars', height: '165', mass: '75', hairColor: 'brown', skinColor: 'light', eyeColor: 'blue', birthYear: '47BBY', gender: 'female', homeworld: 'Tatooine', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Han Solo', height: '180', mass: '80', hairColor: 'brown', skinColor: 'fair', eyeColor: 'brown', birthYear: '29BBY', gender: 'male', homeworld: 'Corellia', species: ['Human'], starships: ['Millennium Falcon'], vehicles: [] },
  { name: 'Chewbacca', height: '228', mass: '112', hairColor: 'brown', skinColor: 'unknown', eyeColor: 'blue', birthYear: '200BBY', gender: 'male', homeworld: 'Kashyyyk', species: ['Wookiee'], starships: ['Millennium Falcon'], vehicles: ['AT-ST'] },
  { name: 'Greedo', height: '173', mass: '74', hairColor: 'n/a', skinColor: 'green', eyeColor: 'black', birthYear: '44BBY', gender: 'male', homeworld: 'Rodia', species: ['Rodian'], starships: [], vehicles: [] },
  { name: 'Jabba the Hutt', height: '175', mass: '1358', hairColor: 'n/a', skinColor: 'green-tan, brown', eyeColor: 'orange', birthYear: '600BBY', gender: 'hermaphrodite', homeworld: 'Tatooine', species: ['Hutt'], starships: [], vehicles: ['Sail barge'] },
  { name: 'Wedge Antilles', height: '170', mass: '77', hairColor: 'brown', skinColor: 'fair', eyeColor: 'hazel', birthYear: '21BBY', gender: 'male', homeworld: 'Corellia', species: ['Human'], starships: ['X-wing'], vehicles: ['Snowspeeder'] },
  { name: 'Biggs Darklighter', height: '183', mass: '84', hairColor: 'black', skinColor: 'light', eyeColor: 'brown', birthYear: '24BBY', gender: 'male', homeworld: 'Tatooine', species: ['Human'], starships: ['X-wing'], vehicles: [] },
  { name: 'Lando Calrissian', height: '177', mass: '79', hairColor: 'black', skinColor: 'dark', eyeColor: 'brown', birthYear: '31BBY', gender: 'male', homeworld: 'Socorro', species: ['Human'], starships: ['Millennium Falcon'], vehicles: [] },
  { name: 'Lobot', height: '175', mass: '79', hairColor: 'none', skinColor: 'light', eyeColor: 'brown', birthYear: '37BBY', gender: 'male', homeworld: 'Bespin', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Wicket W. Warrick', height: '88', mass: '20', hairColor: 'brown', skinColor: 'brown', eyeColor: 'brown', birthYear: '8BBY', gender: 'male', homeworld: 'Endor', species: ['Ewok'], starships: [], vehicles: [] },
  { name: 'Nien Nunb', height: '160', mass: '68', hairColor: 'none', skinColor: 'grey', eyeColor: 'black', birthYear: 'unknown', gender: 'male', homeworld: 'Sullust', species: ['Sullustan'], starships: ['Millennium Falcon'], vehicles: [] },
  { name: 'Admiral Ackbar', height: '180', mass: '83', hairColor: 'none', skinColor: 'brown mottle', eyeColor: 'orange', birthYear: '41BBY', gender: 'male', homeworld: 'Mon Cala', species: ['Mon Calamari'], starships: ['Home One'], vehicles: [] },
  { name: 'Grand Moff Tarkin', height: '180', mass: '64', hairColor: 'brown', skinColor: 'light', eyeColor: 'blue', birthYear: '64BBY', gender: 'male', homeworld: 'Eriadu', species: ['Human'], starships: ['Star Destroyer'], vehicles: [] },
  { name: 'Admiral Piett', height: '180', mass: 'unknown', hairColor: 'brown', skinColor: 'light', eyeColor: 'blue', birthYear: '38BBY', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: ['Executor'], vehicles: [] },
  { name: 'General Veers', height: '193', mass: 'unknown', hairColor: 'brown', skinColor: 'light', eyeColor: 'blue', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: ['AT-AT'] },
  { name: 'Boba Fett', height: '183', mass: '78.2', hairColor: 'black', skinColor: 'fair', eyeColor: 'brown', birthYear: '31.5BBY', gender: 'male', homeworld: 'Kamino', species: ['Human'], starships: ['Slave I'], vehicles: [] },
  { name: 'IG-88', height: '200', mass: '140', hairColor: 'none', skinColor: 'metal', eyeColor: 'red', birthYear: '15BBY', gender: 'none', homeworld: 'unknown', species: ['Droid'], starships: [], vehicles: [] },
  { name: 'Bossk', height: '190', mass: '113', hairColor: 'none', skinColor: 'green', eyeColor: 'orange', birthYear: '53BBY', gender: 'male', homeworld: 'unknown', species: ['Trandoshan'], starships: ['Slave I'], vehicles: [] },
  { name: 'Dengar', height: '180', mass: '80', hairColor: 'brown', skinColor: 'light', eyeColor: 'brown', birthYear: '70BBY', gender: 'male', homeworld: 'Corellia', species: ['Human'], starships: [], vehicles: [] },
  { name: '4-LOM', height: '167', mass: 'unknown', hairColor: 'none', skinColor: 'metal', eyeColor: 'yellow', birthYear: 'unknown', gender: 'none', homeworld: 'unknown', species: ['Droid'], starships: [], vehicles: [] },
  { name: 'Zuckuss', height: '150', mass: '65', hairColor: 'none', skinColor: 'brown, green', eyeColor: 'brown', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  // Prequel Trilogy
  { name: 'Obi-Wan Kenobi', height: '182', mass: '77', hairColor: 'auburn, white', skinColor: 'fair', eyeColor: 'blue-gray', birthYear: '57BBY', gender: 'male', homeworld: 'Stewjon', species: ['Human'], starships: ['Venator-class Star Destroyer', 'Naboo Royal Starship', 'Delta-7 Aethersprite', 'Eta-2 Actis interceptor'], vehicles: [] },
  { name: 'Anakin Skywalker', height: '188', mass: '84', hairColor: 'blond', skinColor: 'fair', eyeColor: 'blue', birthYear: '41.9BBY', gender: 'male', homeworld: 'Tatooine', species: ['Human'], starships: ['Naboo N-1 starfighter', 'Venator-class Star Destroyer', 'Eta-2 Actis interceptor'], vehicles: ['Podracer'] },
  { name: 'Yoda', height: '66', mass: '17', hairColor: 'white', skinColor: 'green', eyeColor: 'brown', birthYear: '896BBY', gender: 'male', homeworld: 'Dagobah', species: ["Yoda's species"], starships: [], vehicles: [] },
  { name: 'Palpatine', height: '170', mass: '75', hairColor: 'grey', skinColor: 'pale', eyeColor: 'yellow', birthYear: '82BBY', gender: 'male', homeworld: 'Naboo', species: ['Human'], starships: ['Executor'], vehicles: [] },
  { name: 'Qui-Gon Jinn', height: '193', mass: '89', hairColor: 'brown', skinColor: 'fair', eyeColor: 'blue', birthYear: '92BBY', gender: 'male', homeworld: 'Coruscant', species: ['Human'], starships: ['Naboo Royal Starship', 'Consular-class cruiser'], vehicles: [] },
  { name: 'Padmé Amidala', height: '165', mass: '45', hairColor: 'brown', skinColor: 'light', eyeColor: 'brown', birthYear: '46BBY', gender: 'female', homeworld: 'Naboo', species: ['Human'], starships: ['Naboo Royal Starship', 'Naboo N-1 starfighter', 'Venator-class Star Destroyer'], vehicles: [] },
  { name: 'Jar Jar Binks', height: '196', mass: '66', hairColor: 'none', skinColor: 'orange', eyeColor: 'orange', birthYear: '52BBY', gender: 'male', homeworld: 'Naboo', species: ['Gungan'], starships: [], vehicles: [] },
  { name: 'Mace Windu', height: '188', mass: '84', hairColor: 'none', skinColor: 'dark', eyeColor: 'brown', birthYear: '72BBY', gender: 'male', homeworld: 'Haruun Kal', species: ['Human'], starships: ['Venator-class Star Destroyer'], vehicles: [] },
  { name: 'Ki-Adi-Mundi', height: '198', mass: '82', hairColor: 'white', skinColor: 'pale', eyeColor: 'yellow', birthYear: '92BBY', gender: 'male', homeworld: 'Cerea', species: ['Cerean'], starships: [], vehicles: [] },
  { name: 'Kit Fisto', height: '196', mass: '87', hairColor: 'none', skinColor: 'green', eyeColor: 'black', birthYear: 'unknown', gender: 'male', homeworld: 'Glee Anselm', species: ['Nautolan'], starships: [], vehicles: [] },
  { name: 'Plo Koon', height: '188', mass: '80', hairColor: 'none', skinColor: 'orange', eyeColor: 'black', birthYear: '22BBY', gender: 'male', homeworld: 'Dorin', species: ['Kel Dor'], starships: [], vehicles: [] },
  { name: 'Count Dooku', height: '193', mass: '80', hairColor: 'white', skinColor: 'fair', eyeColor: 'brown', birthYear: '102BBY', gender: 'male', homeworld: 'Serenno', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Jango Fett', height: '183', mass: '79', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: '66BBY', gender: 'male', homeworld: 'Concord Dawn', species: ['Human'], starships: ['Slave I'], vehicles: [] },
  { name: 'Darth Maul', height: '175', mass: '80', hairColor: 'none', skinColor: 'red, black tattoos', eyeColor: 'yellow', birthYear: '54BBY', gender: 'male', homeworld: 'Dathomir', species: ['Dathomirian'], starships: [], vehicles: ['Sith speeder'] },
  { name: 'General Grievous', height: '216', mass: '159', hairColor: 'none', skinColor: 'brown, white', eyeColor: 'green, yellow', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Kaleesh'], starships: ['Invisible Hand'], vehicles: ['Tsmeu-6 wheel bike'] },
  { name: 'Nute Gunray', height: '191', mass: '90', hairColor: 'none', skinColor: 'green-grey', eyeColor: 'red', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Neimoidian'], starships: [], vehicles: [] },
  { name: 'Watto', height: '137', mass: 'unknown', hairColor: 'none', skinColor: 'blue, grey', eyeColor: 'yellow', birthYear: 'unknown', gender: 'male', homeworld: 'Toydaria', species: ['Toydarian'], starships: [], vehicles: [] },
  { name: 'Sebulba', height: '112', mass: '40', hairColor: 'none', skinColor: 'grey, red', eyeColor: 'orange', birthYear: 'unknown', gender: 'male', homeworld: 'Malastare', species: ['Dug'], starships: [], vehicles: ['Podracer'] },
  { name: 'Shmi Skywalker', height: '163', mass: 'unknown', hairColor: 'black', skinColor: 'fair', eyeColor: 'brown', birthYear: '72BBY', gender: 'female', homeworld: 'Tatooine', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Cliegg Lars', height: '183', mass: 'unknown', hairColor: 'brown', skinColor: 'fair', eyeColor: 'blue', birthYear: '82BBY', gender: 'male', homeworld: 'Tatooine', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Bail Organa', height: '191', mass: '80', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: '67BBY', gender: 'male', homeworld: 'Alderaan', species: ['Human'], starships: ['Tantive IV'], vehicles: [] },
  { name: 'Mon Mothma', height: '150', mass: 'unknown', hairColor: 'auburn', skinColor: 'fair', eyeColor: 'grey', birthYear: '48BBY', gender: 'female', homeworld: 'Chandrila', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Dexter Jettster', height: '198', mass: '102', hairColor: 'none', skinColor: 'brown', eyeColor: 'yellow', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Besalisk'], starships: [], vehicles: [] },
  { name: 'Zam Wesell', height: '168', mass: '55', hairColor: 'blonde', skinColor: 'yellow, green', eyeColor: 'yellow', birthYear: 'unknown', gender: 'female', homeworld: 'unknown', species: ['Clawdite'], starships: [], vehicles: [] },
  { name: 'Aayla Secura', height: '178', mass: '55', hairColor: 'none', skinColor: 'blue', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'Ryloth', species: ["Twi'lek"], starships: [], vehicles: [] },
  { name: 'Luminara Unduli', height: '170', mass: '56.2', hairColor: 'black', skinColor: 'green', eyeColor: 'blue', birthYear: '58BBY', gender: 'female', homeworld: 'unknown', species: ['Mirialan'], starships: [], vehicles: [] },
  { name: 'Barriss Offee', height: '166', mass: '50', hairColor: 'black', skinColor: 'green', eyeColor: 'blue', birthYear: '40BBY', gender: 'female', homeworld: 'unknown', species: ['Mirialan'], starships: [], vehicles: [] },
  { name: 'Shaak Ti', height: '178', mass: '57', hairColor: 'none', skinColor: 'red, white, blue', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'Shili', species: ['Togruta'], starships: [], vehicles: [] },
  { name: 'Adi Gallia', height: '184', mass: '50', hairColor: 'none', skinColor: 'dark', eyeColor: 'blue', birthYear: 'unknown', gender: 'female', homeworld: 'Coruscant', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Saesee Tiin', height: '188', mass: 'unknown', hairColor: 'none', skinColor: 'pale', eyeColor: 'orange', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Even Piell', height: '122', mass: 'unknown', hairColor: 'none', skinColor: 'pink', eyeColor: 'orange', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Yarael Poof', height: '264', mass: 'unknown', hairColor: 'none', skinColor: 'white', eyeColor: 'yellow', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Oppo Rancisis', height: '213', mass: 'unknown', hairColor: 'white', skinColor: 'green', eyeColor: 'orange', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Depa Billaba', height: '167', mass: 'unknown', hairColor: 'black', skinColor: 'dark', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Jocasta Nu', height: '167', mass: 'unknown', hairColor: 'white', skinColor: 'fair', eyeColor: 'blue', birthYear: '76BBY', gender: 'female', homeworld: 'Coruscant', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Coleman Trebor', height: '224', mass: 'unknown', hairColor: 'none', skinColor: 'green', eyeColor: 'orange', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  // Clone Wars
  { name: 'Ahsoka Tano', height: '170', mass: '54', hairColor: 'none', skinColor: 'orange', eyeColor: 'blue', birthYear: '36BBY', gender: 'female', homeworld: 'Shili', species: ['Togruta'], starships: [], vehicles: [] },
  { name: 'Captain Rex', height: '183', mass: '85', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: '32BBY', gender: 'male', homeworld: 'Kamino', species: ['Human'], starships: ['Venator-class Star Destroyer'], vehicles: [] },
  { name: 'Commander Cody', height: '183', mass: '85', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: '32BBY', gender: 'male', homeworld: 'Kamino', species: ['Human'], starships: ['Venator-class Star Destroyer'], vehicles: [] },
  { name: 'Asajj Ventress', height: '173', mass: '52', hairColor: 'none', skinColor: 'pale', eyeColor: 'blue', birthYear: '50BBY', gender: 'female', homeworld: 'Dathomir', species: ['Dathomirian'], starships: [], vehicles: [] },
  { name: 'Hondo Ohnaka', height: '172', mass: 'unknown', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Weequay'], starships: [], vehicles: [] },
  { name: 'Savage Opress', height: '203', mass: '162', hairColor: 'none', skinColor: 'black, yellow', eyeColor: 'yellow', birthYear: 'unknown', gender: 'male', homeworld: 'Dathomir', species: ['Dathomirian'], starships: [], vehicles: [] },
  { name: 'Pre Vizsla', height: '182', mass: 'unknown', hairColor: 'black', skinColor: 'light', eyeColor: 'brown', birthYear: 'unknown', gender: 'male', homeworld: 'Mandalore', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Bo-Katan Kryze', height: '170', mass: 'unknown', hairColor: 'red', skinColor: 'light', eyeColor: 'blue', birthYear: 'unknown', gender: 'female', homeworld: 'Mandalore', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Cad Bane', height: '185', mass: 'unknown', hairColor: 'none', skinColor: 'blue, grey', eyeColor: 'red', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  // Sequel Trilogy
  { name: 'Rey', height: '170', mass: '54', hairColor: 'brown', skinColor: 'light', eyeColor: 'hazel', birthYear: '15ABY', gender: 'female', homeworld: 'Jakku', species: ['Human'], starships: ['Millennium Falcon', 'T-70 X-wing'], vehicles: [] },
  { name: 'Finn', height: '178', mass: '73', hairColor: 'black', skinColor: 'dark', eyeColor: 'dark', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: ['Millennium Falcon', 'T-70 X-wing'], vehicles: [] },
  { name: 'Poe Dameron', height: '172', mass: '80', hairColor: 'brown', skinColor: 'light', eyeColor: 'brown', birthYear: '2ABY', gender: 'male', homeworld: 'Yavin IV', species: ['Human'], starships: ['T-70 X-wing', 'Millennium Falcon'], vehicles: [] },
  { name: 'Kylo Ren', height: '189', mass: '89', hairColor: 'black', skinColor: 'light', eyeColor: 'brown', birthYear: '5ABY', gender: 'male', homeworld: 'Chandrila', species: ['Human'], starships: ['Finalizer'], vehicles: [] },
  { name: 'BB-8', height: '67', mass: 'unknown', hairColor: 'none', skinColor: 'white, orange', eyeColor: 'black', birthYear: 'unknown', gender: 'none', homeworld: 'unknown', species: ['Droid'], starships: ['T-70 X-wing'], vehicles: [] },
  { name: 'Captain Phasma', height: '200', mass: 'unknown', hairColor: 'unknown', skinColor: 'unknown', eyeColor: 'unknown', birthYear: 'unknown', gender: 'female', homeworld: 'unknown', species: ['Human'], starships: ['Finalizer'], vehicles: [] },
  { name: 'General Hux', height: '185', mass: 'unknown', hairColor: 'red', skinColor: 'light', eyeColor: 'blue-grey', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: ['Finalizer'], vehicles: [] },
  { name: 'Maz Kanata', height: '110', mass: 'unknown', hairColor: 'none', skinColor: 'orange', eyeColor: 'green', birthYear: 'over 1000BBY', gender: 'female', homeworld: 'Takodana', species: ['Maz Kanata species'], starships: [], vehicles: [] },
  { name: 'Snoke', height: '218', mass: 'unknown', hairColor: 'none', skinColor: 'pale', eyeColor: 'dark', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: ['Supremacy'], vehicles: [] },
  { name: 'Rose Tico', height: '163', mass: 'unknown', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: ['Ski speeder'] },
  { name: 'Zorii Bliss', height: '168', mass: 'unknown', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'Kijimi', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Jannah', height: '175', mass: 'unknown', hairColor: 'black', skinColor: 'dark', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Babu Frik', height: '25', mass: 'unknown', hairColor: 'grey', skinColor: 'brown', eyeColor: 'black', birthYear: 'unknown', gender: 'male', homeworld: 'Kijimi', species: ['Anzellan'], starships: [], vehicles: [] },
  // Rogue One
  { name: 'Jyn Erso', height: '160', mass: 'unknown', hairColor: 'brown', skinColor: 'light', eyeColor: 'green', birthYear: '21BBY', gender: 'female', homeworld: "Lah'mu", species: ['Human'], starships: ['U-wing'], vehicles: [] },
  { name: 'Cassian Andor', height: '178', mass: 'unknown', hairColor: 'brown', skinColor: 'tan', eyeColor: 'brown', birthYear: '26BBY', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: ['U-wing'], vehicles: [] },
  { name: 'K-2SO', height: '216', mass: 'unknown', hairColor: 'none', skinColor: 'charcoal', eyeColor: 'white', birthYear: 'unknown', gender: 'none', homeworld: 'unknown', species: ['Droid'], starships: ['U-wing'], vehicles: [] },
  { name: 'Chirrut Îmwe', height: '173', mass: '82', hairColor: 'black', skinColor: 'tan', eyeColor: 'grey', birthYear: '52BBY', gender: 'male', homeworld: 'Jedha', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Baze Malbus', height: '197', mass: 'unknown', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: '47BBY', gender: 'male', homeworld: 'Jedha', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Bodhi Rook', height: '178', mass: 'unknown', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: 'unknown', gender: 'male', homeworld: 'Jedha', species: ['Human'], starships: ['U-wing'], vehicles: [] },
  { name: 'Saw Gerrera', height: '178', mass: 'unknown', hairColor: 'black', skinColor: 'dark', eyeColor: 'brown', birthYear: '41BBY', gender: 'male', homeworld: 'Onderon', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Galen Erso', height: '184', mass: 'unknown', hairColor: 'brown, grey', skinColor: 'light', eyeColor: 'blue', birthYear: '56BBY', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Orson Krennic', height: '185', mass: 'unknown', hairColor: 'white', skinColor: 'light', eyeColor: 'blue', birthYear: '57BBY', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: ['Star Destroyer'], vehicles: [] },
  // Solo
  { name: "Qi'ra", height: '168', mass: 'unknown', hairColor: 'brown', skinColor: 'light', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'Corellia', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Tobias Beckett', height: '185', mass: 'unknown', hairColor: 'grey', skinColor: 'light', eyeColor: 'blue', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'L3-37', height: '179', mass: 'unknown', hairColor: 'none', skinColor: 'metal', eyeColor: 'white', birthYear: 'unknown', gender: 'none', homeworld: 'unknown', species: ['Droid'], starships: ['Millennium Falcon'], vehicles: [] },
  { name: 'Enfys Nest', height: '165', mass: 'unknown', hairColor: 'brown', skinColor: 'tan', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Dryden Vos', height: '188', mass: 'unknown', hairColor: 'black', skinColor: 'light, red veins', eyeColor: 'red', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  // The Mandalorian
  { name: 'Din Djarin', height: '180', mass: '79', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: 'unknown', gender: 'male', homeworld: 'Mandalore', species: ['Human'], starships: ['Razor Crest'], vehicles: [] },
  { name: 'Grogu', height: '34', mass: 'unknown', hairColor: 'none', skinColor: 'green', eyeColor: 'brown', birthYear: '41BBY', gender: 'male', homeworld: 'Coruscant', species: ["Yoda's species"], starships: ['Razor Crest'], vehicles: [] },
  { name: 'Kuiil', height: '103', mass: 'unknown', hairColor: 'none', skinColor: 'grey', eyeColor: 'black', birthYear: 'unknown', gender: 'male', homeworld: 'Arvala-7', species: ['Ugnaught'], starships: [], vehicles: [] },
  { name: 'IG-11', height: '188', mass: 'unknown', hairColor: 'none', skinColor: 'metal', eyeColor: 'red', birthYear: 'unknown', gender: 'none', homeworld: 'unknown', species: ['Droid'], starships: [], vehicles: [] },
  { name: 'Cara Dune', height: '175', mass: 'unknown', hairColor: 'black', skinColor: 'dark', eyeColor: 'brown', birthYear: '13BBY', gender: 'female', homeworld: 'Alderaan', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Greef Karga', height: '182', mass: 'unknown', hairColor: 'grey', skinColor: 'light', eyeColor: 'brown', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Moff Gideon', height: '183', mass: 'unknown', hairColor: 'black, grey', skinColor: 'dark', eyeColor: 'brown', birthYear: 'unknown', gender: 'male', homeworld: 'unknown', species: ['Human'], starships: ['Star Destroyer'], vehicles: [] },
  { name: 'Fennec Shand', height: '166', mass: 'unknown', hairColor: 'black', skinColor: 'tan', eyeColor: 'brown', birthYear: 'unknown', gender: 'female', homeworld: 'unknown', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Cobb Vanth', height: '183', mass: 'unknown', hairColor: 'blond', skinColor: 'tan', eyeColor: 'blue', birthYear: 'unknown', gender: 'male', homeworld: 'Tatooine', species: ['Human'], starships: [], vehicles: [] },
  { name: 'Bib Fortuna', height: '180', mass: 'unknown', hairColor: 'none', skinColor: 'pale pink', eyeColor: 'yellow', birthYear: 'unknown', gender: 'male', homeworld: 'Ryloth', species: ["Twi'lek"], starships: [], vehicles: [] },
];

// ---------------------------------------------------------------------------
// Films — 11 entries (Episodes I–IX + Rogue One + Solo)
// ---------------------------------------------------------------------------
const FILMS_DATA = [
  {
    title: 'The Phantom Menace', episodeId: 1, director: 'George Lucas', producer: 'Rick McCallum', releaseDate: '1999-05-19',
    openingCrawl: 'Turmoil has engulfed the Galactic Republic. The taxation of trade routes to outlying star systems is in dispute. Hoping to resolve the matter with a blockade of deadly battleships, the greedy Trade Federation has stopped all shipping to the small planet of Naboo.',
    characters: ['Anakin Skywalker', 'Obi-Wan Kenobi', 'Qui-Gon Jinn', 'Padmé Amidala', 'Jar Jar Binks', 'Palpatine', 'Yoda', 'Mace Windu', 'Ki-Adi-Mundi', 'C-3PO', 'R2-D2', 'Plo Koon', 'Darth Maul', 'Nute Gunray', 'Watto', 'Sebulba', 'Shmi Skywalker', 'Adi Gallia', 'Even Piell', 'Yarael Poof', 'Oppo Rancisis', 'Saesee Tiin', 'Depa Billaba'],
    planets: ['Tatooine', 'Naboo', 'Coruscant'],
    species: ['Human', 'Droid', "Yoda's species", 'Gungan', 'Cerean', 'Kel Dor', 'Neimoidian', 'Toydarian', 'Dug', 'Dathomirian'],
    starships: ['Naboo Royal Starship', 'Naboo N-1 starfighter', 'Consular-class cruiser'],
    vehicles: ['AAT', 'MTT', 'Podracer', 'STAP', 'Flash speeder'],
  },
  {
    title: 'Attack of the Clones', episodeId: 2, director: 'George Lucas', producer: 'Rick McCallum', releaseDate: '2002-05-16',
    openingCrawl: 'There is unrest in the Galactic Senate. Several thousand solar systems have declared their intentions to leave the Republic. This separatist movement, under the leadership of the mysterious Count Dooku, has made it difficult for the limited number of Jedi Knights to maintain peace and order in the galaxy.',
    characters: ['Anakin Skywalker', 'Obi-Wan Kenobi', 'Padmé Amidala', 'Palpatine', 'Yoda', 'Mace Windu', 'Count Dooku', 'Jango Fett', 'Boba Fett', 'C-3PO', 'R2-D2', 'Ki-Adi-Mundi', 'Kit Fisto', 'Plo Koon', 'Cliegg Lars', 'Shmi Skywalker', 'Owen Lars', 'Dexter Jettster', 'Zam Wesell', 'Bail Organa', 'Luminara Unduli', 'Barriss Offee', 'Aayla Secura', 'Shaak Ti', 'Adi Gallia', 'Saesee Tiin', 'Even Piell', 'Coleman Trebor', 'Nute Gunray'],
    planets: ['Coruscant', 'Naboo', 'Kamino', 'Geonosis', 'Tatooine'],
    species: ['Human', 'Droid', 'Cerean', 'Nautolan', 'Kel Dor', 'Neimoidian', 'Kaminoan', 'Geonosian', 'Clawdite', 'Besalisk', 'Mirialan', 'Togruta'],
    starships: ['Slave I', 'Naboo N-1 starfighter', 'Venator-class Star Destroyer', 'Delta-7 Aethersprite'],
    vehicles: ['LAAT/i gunship', 'AT-TE', 'AAT', 'Hailfire droid', 'Corporate Alliance tank droid'],
  },
  {
    title: 'Revenge of the Sith', episodeId: 3, director: 'George Lucas', producer: 'Rick McCallum', releaseDate: '2005-05-19',
    openingCrawl: 'War! The Republic is crumbling under attacks by the ruthless Sith Lord, Count Dooku. There are heroes on both sides. Evil is everywhere.',
    characters: ['Anakin Skywalker', 'Obi-Wan Kenobi', 'Padmé Amidala', 'Palpatine', 'Yoda', 'Mace Windu', 'Count Dooku', 'C-3PO', 'R2-D2', 'Ki-Adi-Mundi', 'Kit Fisto', 'Plo Koon', 'General Grievous', 'Bail Organa', 'Mon Mothma', 'Luminara Unduli', 'Aayla Secura', 'Shaak Ti', 'Nute Gunray', 'Commander Cody', 'Bib Fortuna'],
    planets: ['Coruscant', 'Kashyyyk', 'Mustafar', 'Naboo', 'Utapau', 'Felucia', 'Mygeeto', 'Saleucami'],
    species: ['Human', 'Droid', "Yoda's species", 'Wookiee', 'Cerean', 'Nautolan', 'Kel Dor', 'Neimoidian', 'Kaleesh', 'Mirialan', 'Togruta'],
    starships: ['Venator-class Star Destroyer', 'Invisible Hand', 'Naboo N-1 starfighter', 'Eta-2 Actis interceptor'],
    vehicles: ['LAAT/i gunship', 'AT-TE', 'Clone turbo tank', 'Droid tri-fighter', 'Tsmeu-6 wheel bike', 'BARC speeder'],
  },
  {
    title: 'A New Hope', episodeId: 4, director: 'George Lucas', producer: 'Gary Kurtz, Rick McCallum', releaseDate: '1977-05-25',
    openingCrawl: "It is a period of civil war. Rebel spaceships, striking from a hidden base, have won their first victory against the evil Galactic Empire. During the battle, Rebel spies managed to steal secret plans to the Empire's ultimate weapon, the DEATH STAR, an armored space station with enough power to destroy an entire planet.",
    characters: ['Luke Skywalker', 'Leia Organa', 'Han Solo', 'Chewbacca', 'Darth Vader', 'Obi-Wan Kenobi', 'C-3PO', 'R2-D2', 'Owen Lars', 'Beru Whitesun Lars', 'Wedge Antilles', 'Biggs Darklighter', 'Greedo', 'Jabba the Hutt', 'Grand Moff Tarkin'],
    planets: ['Tatooine', 'Alderaan', 'Yavin IV'],
    species: ['Human', 'Droid', 'Rodian', 'Wookiee', 'Hutt'],
    starships: ['CR90 corvette', 'Star Destroyer', 'Millennium Falcon', 'Y-wing', 'X-wing', 'TIE Advanced x1', 'Tantive IV'],
    vehicles: ['Sand Crawler', 'X-34 landspeeder', 'T-16 skyhopper', 'TIE/LN starfighter'],
  },
  {
    title: 'The Empire Strikes Back', episodeId: 5, director: 'Irvin Kershner', producer: 'Gary Kurtz, Rick McCallum', releaseDate: '1980-05-17',
    openingCrawl: 'It is a dark time for the Rebellion. Although the Death Star has been destroyed, Imperial troops have driven the Rebel forces from their hidden base and pursued them across the galaxy.',
    characters: ['Luke Skywalker', 'Leia Organa', 'Han Solo', 'Chewbacca', 'Darth Vader', 'C-3PO', 'R2-D2', 'Yoda', 'Lando Calrissian', 'Lobot', 'Boba Fett', 'IG-88', 'Bossk', 'Dengar', '4-LOM', 'Zuckuss', 'Admiral Piett'],
    planets: ['Hoth', 'Dagobah', 'Bespin'],
    species: ['Human', 'Droid', "Yoda's species", 'Wookiee', 'Trandoshan'],
    starships: ['Star Destroyer', 'Millennium Falcon', 'X-wing', 'Executor', 'Slave I', 'TIE Bomber', 'TIE Interceptor'],
    vehicles: ['Snowspeeder', 'AT-AT', 'AT-ST', 'Storm IV Twin-Pod cloud car'],
  },
  {
    title: 'Return of the Jedi', episodeId: 6, director: 'Richard Marquand', producer: 'Howard Kazanjian, George Lucas, Rick McCallum', releaseDate: '1983-05-25',
    openingCrawl: 'Luke Skywalker has returned to his home planet of Tatooine in an attempt to rescue his friend Han Solo from the clutches of the vile gangster Jabba the Hutt.',
    characters: ['Luke Skywalker', 'Leia Organa', 'Han Solo', 'Chewbacca', 'Darth Vader', 'C-3PO', 'R2-D2', 'Yoda', 'Lando Calrissian', 'Jabba the Hutt', 'Palpatine', 'Wedge Antilles', 'Boba Fett', 'Nien Nunb', 'Admiral Ackbar', 'Admiral Piett', 'Wicket W. Warrick', 'Bib Fortuna'],
    planets: ['Tatooine', 'Endor', 'Coruscant'],
    species: ['Human', 'Droid', "Yoda's species", 'Wookiee', 'Hutt', "Twi'lek", 'Sullustan', 'Mon Calamari', 'Ewok', 'Gamorrean'],
    starships: ['Star Destroyer', 'Millennium Falcon', 'X-wing', 'Y-wing', 'A-wing', 'B-wing', 'Executor', 'Home One', 'Lambda-class shuttle', 'Nebulon-B escort frigate'],
    vehicles: ['AT-ST', 'Sail barge', '74-Z speeder bike', 'Dewback', 'Ronto'],
  },
  {
    title: 'The Force Awakens', episodeId: 7, director: 'J.J. Abrams', producer: 'Kathleen Kennedy, J.J. Abrams, Bryan Burk', releaseDate: '2015-12-11',
    openingCrawl: 'Luke Skywalker has vanished. In his absence, the sinister FIRST ORDER has risen from the ashes of the Empire and will not rest until Skywalker, the last Jedi, has been destroyed.',
    characters: ['Rey', 'Finn', 'Poe Dameron', 'Kylo Ren', 'Han Solo', 'Chewbacca', 'Leia Organa', 'C-3PO', 'R2-D2', 'BB-8', 'Captain Phasma', 'General Hux', 'Maz Kanata', 'Snoke'],
    planets: ['Jakku', "D'Qar", 'Takodana', 'Hosnian Prime'],
    species: ['Human', 'Droid', 'Wookiee', 'Maz Kanata species'],
    starships: ['Millennium Falcon', 'T-70 X-wing', 'Star Destroyer', 'Finalizer'],
    vehicles: [],
  },
  {
    title: 'The Last Jedi', episodeId: 8, director: 'Rian Johnson', producer: 'Kathleen Kennedy, Ram Bergman', releaseDate: '2017-12-15',
    openingCrawl: 'The FIRST ORDER reigns. Having decimated the peaceful Republic, Supreme Leader Snoke now deploys the merciless legions of the First Order to seize military control of the galaxy.',
    characters: ['Rey', 'Finn', 'Poe Dameron', 'Kylo Ren', 'Leia Organa', 'Luke Skywalker', 'C-3PO', 'R2-D2', 'BB-8', 'Captain Phasma', 'General Hux', 'Snoke', 'Rose Tico', 'Admiral Ackbar'],
    planets: ["D'Qar", 'Ahch-To', 'Crait'],
    species: ['Human', 'Droid', "Yoda's species", 'Mon Calamari'],
    starships: ['Millennium Falcon', 'T-70 X-wing', 'Star Destroyer', 'Finalizer', 'Supremacy', 'Resistance Bomber'],
    vehicles: ['AT-M6', 'Ski speeder'],
  },
  {
    title: 'The Rise of Skywalker', episodeId: 9, director: 'J.J. Abrams', producer: 'Kathleen Kennedy, J.J. Abrams, Michelle Rejwan', releaseDate: '2019-12-19',
    openingCrawl: 'The dead speak! The galaxy has heard a mysterious broadcast, a threat of REVENGE in the sinister voice of the late EMPEROR PALPATINE.',
    characters: ['Rey', 'Finn', 'Poe Dameron', 'Kylo Ren', 'Leia Organa', 'C-3PO', 'R2-D2', 'BB-8', 'Palpatine', 'Lando Calrissian', 'Zorii Bliss', 'Jannah', 'Babu Frik', 'Maz Kanata'],
    planets: ['Exegol', 'Jakku', 'Coruscant', 'Pasaana', 'Kijimi', 'Kef Bir'],
    species: ['Human', 'Droid', 'Anzellan', 'Maz Kanata species'],
    starships: ['Millennium Falcon', 'T-70 X-wing', 'Star Destroyer'],
    vehicles: [],
  },
  {
    title: 'Rogue One: A Star Wars Story', episodeId: 3.5, director: 'Gareth Edwards', producer: 'Kathleen Kennedy, Allison Shearmur, Simon Emanuel', releaseDate: '2016-12-16',
    openingCrawl: 'A long time ago in a galaxy far, far away.... It is a period of unrest and hope. Imperial forces have occupied a once peaceful Republic. Rumors are spreading that those who serve the Empire are constructing a weapon of unimaginable power.',
    characters: ['Jyn Erso', 'Cassian Andor', 'K-2SO', 'Chirrut Îmwe', 'Baze Malbus', 'Bodhi Rook', 'Saw Gerrera', 'Galen Erso', 'Orson Krennic', 'Bail Organa', 'Mon Mothma', 'Darth Vader', 'Grand Moff Tarkin'],
    planets: ["Lah'mu", 'Jedha', 'Eadu', 'Scarif', 'Yavin IV', 'Coruscant'],
    species: ['Human', 'Droid'],
    starships: ['U-wing', 'Hammerhead corvette', 'Star Destroyer', 'Profundity', 'X-wing', 'Y-wing'],
    vehicles: ['Imperial hover tank', 'TIE/LN starfighter'],
  },
  {
    title: 'Solo: A Star Wars Story', episodeId: 3.9, director: 'Ron Howard', producer: 'Kathleen Kennedy, Allison Shearmur, Simon Emanuel', releaseDate: '2018-05-25',
    openingCrawl: 'It is a lawless time. CRIME SYNDICATES compete for resources — food, medicine, and hyperfuel. On the shipyards of Corellia, gangs force young children to steal for them. In order to earn their freedom, a young man and his girlfriend have made a deal with a criminal gang.',
    characters: ['Han Solo', 'Chewbacca', "Qi'ra", 'Tobias Beckett', 'L3-37', 'Lando Calrissian', 'Enfys Nest', 'Darth Maul', 'Dryden Vos'],
    planets: ['Corellia', 'Mimban', 'Kessel', 'Savareen'],
    species: ['Human', 'Droid', 'Wookiee', 'Dathomirian', 'Ardennian'],
    starships: ['Millennium Falcon', 'Slave I'],
    vehicles: [],
  },
];

// ---------------------------------------------------------------------------
// Seed function
// ---------------------------------------------------------------------------

export async function seed(dataSource: DataSource) {
  const planetRepo = dataSource.getRepository(Planet);
  const speciesRepo = dataSource.getRepository(Species);
  const starshipRepo = dataSource.getRepository(Starship);
  const vehicleRepo = dataSource.getRepository(Vehicle);
  const characterRepo = dataSource.getRepository(Character);
  const filmRepo = dataSource.getRepository(Film);

  console.log('Seeding planets...');
  for (const p of PLANETS) {
    await planetRepo.upsert(p, { conflictPaths: ['name'] });
  }

  console.log('Seeding species...');
  for (const s of SPECIES_DATA) {
    const { homeworld: homeworldName, ...rest } = s;
    let homeworldId: number | null = null;
    if (homeworldName) {
      const planet = await planetRepo.findOne({ where: { name: homeworldName } });
      homeworldId = planet?.id ?? null;
    }
    await speciesRepo.upsert({ ...rest, homeworldId }, { conflictPaths: ['name'] });
  }

  console.log('Seeding starships...');
  for (const s of STARSHIPS_DATA) {
    await starshipRepo.upsert(s, { conflictPaths: ['name'] });
  }

  console.log('Seeding vehicles...');
  for (const v of VEHICLES_DATA) {
    await vehicleRepo.upsert(v, { conflictPaths: ['name'] });
  }

  console.log('Seeding characters...');
  for (const c of CHARACTERS_DATA) {
    const { homeworld: homeworldName, species: speciesNames, starships: starshipNames, vehicles: vehicleNames, ...rest } = c;
    let homeworldId: number | null = null;
    if (homeworldName && homeworldName !== 'unknown') {
      const planet = await planetRepo.findOne({ where: { name: homeworldName } });
      homeworldId = planet?.id ?? null;
    }
    await characterRepo.upsert({ ...rest, homeworldId }, { conflictPaths: ['name'] });

    const character = await characterRepo.findOne({
      where: { name: c.name },
      relations: ['species', 'starships', 'vehicles'],
    });
    if (!character) continue;

    character.species = (await Promise.all(speciesNames.map((n) => speciesRepo.findOne({ where: { name: n } })))).filter(Boolean) as Species[];
    character.starships = (await Promise.all(starshipNames.map((n) => starshipRepo.findOne({ where: { name: n } })))).filter(Boolean) as Starship[];
    character.vehicles = (await Promise.all(vehicleNames.map((n) => vehicleRepo.findOne({ where: { name: n } })))).filter(Boolean) as Vehicle[];
    await characterRepo.save(character);
  }

  console.log('Seeding films...');
  for (const f of FILMS_DATA) {
    const { characters: charNames, planets: planetNames, species: speciesNames, starships: starshipNames, vehicles: vehicleNames, ...rest } = f;
    await filmRepo.upsert(rest, { conflictPaths: ['title'] });

    const film = await filmRepo.findOne({
      where: { title: f.title },
      relations: ['characters', 'planets', 'species', 'starships', 'vehicles'],
    });
    if (!film) continue;

    film.characters = (await Promise.all(charNames.map((n) => characterRepo.findOne({ where: { name: n } })))).filter(Boolean) as Character[];
    film.planets = (await Promise.all(planetNames.map((n) => planetRepo.findOne({ where: { name: n } })))).filter(Boolean) as Planet[];
    film.species = (await Promise.all(speciesNames.map((n) => speciesRepo.findOne({ where: { name: n } })))).filter(Boolean) as Species[];
    film.starships = (await Promise.all(starshipNames.map((n) => starshipRepo.findOne({ where: { name: n } })))).filter(Boolean) as Starship[];
    film.vehicles = (await Promise.all(vehicleNames.map((n) => vehicleRepo.findOne({ where: { name: n } })))).filter(Boolean) as Vehicle[];
    await filmRepo.save(film);
  }

  console.log(
    `Seed complete — ${PLANETS.length} planets, ${SPECIES_DATA.length} species, ` +
    `${STARSHIPS_DATA.length} starships, ${VEHICLES_DATA.length} vehicles, ` +
    `${CHARACTERS_DATA.length} characters, ${FILMS_DATA.length} films.`,
  );
}
