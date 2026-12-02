/* Catalogue de démonstration Marché Frais : 30 vendeurs et 180 offres par commune. */
(() => {
  const communes = [
    'Bandalungwa','Barumbu','Bumbu','Gombe','Kalamu','Kasa-Vubu','Kimbanseke','Kinshasa',
    'Kintambo','Kisenso','Lemba','Limete','Lingwala','Makala','Maluku','Masina','Matete',
    'Mont-Ngafula','N’djili','Ngaba','Ngaliema','Ngiri-Ngiri','Nsele','Selembao'
  ];
  const categories = [
    'Fruits et légumes','Poissons et produits de la mer','Viandes et volailles',
    'Céréales et produits agricoles','Produits frais et congelés','Autres produits alimentaires'
  ];
  const sources = {
    acpCold: {
      label:'ACP · relevé de chambres froides et marchés · 27 octobre 2026',
      url:'https://acp.cd/business/kinshasa-hausse-des-prix-de-plusieurs-surgeles-sur-le-marche/'
    },
    acpMeat: {
      label:'ACP · chambre froide Matadikibala, Mont-Ngafula · 6 septembre 2026',
      url:'https://acp.cd/business/kinshasa-hausse-de-1172-du-prix-dun-carton-de-viande-marque-ts/'
    },
    ministry: {
      label:'Ministère de l’Économie nationale · prix observés à Kinshasa, semaine du 23 au 29 novembre 2026',
      url:'https://economie.gouv.cd/services/evolution-des-prix?produit=24303050001&province=164&vue=sites'
    }
  };
  const photos = {
    market:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Kinshasa_Farmers%27_Market.jpg/960px-Kinshasa_Farmers%27_Market.jpg',alt:'Marché paysan de Kinshasa',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Kinshasa_Farmers%27_Market.jpg'},
    banana:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Banana_for_sale.jpg/960px-Banana_for_sale.jpg',alt:'Bananes préparées pour la vente dans un marché congolais',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Banana_for_sale.jpg'},
    fruits:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Fruits_in_Kinshasa.jpg/960px-Fruits_in_Kinshasa.jpg',alt:'Fruits et légumes sur un étal de Kinshasa',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Fruits_in_Kinshasa.jpg'},
    orange:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Oranges_seller.jpg/960px-Oranges_seller.jpg',alt:'Vendeuse d’oranges dans un marché de Kinshasa',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Oranges_seller.jpg'},
    vegetables:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Vegetable_Market_at_Kinshasa,_DRC.jpg?width=900',alt:'Étal de légumes à Kinshasa',credit:'Rahtilak123 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Vegetable_Market_at_Kinshasa,_DRC.jpg'},
    fish:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Fried_Patwa_%28fish%29.jpg/960px-Fried_Patwa_%28fish%29.jpg',alt:'Poisson Patwa vendu à Kinshasa',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Fried_Patwa_(fish).jpg'},
    smokedFish:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Smoked_catfish_on_sale.jpg/960px-Smoked_catfish_on_sale.jpg',alt:'Poisson-chat fumé au marché de Kinshasa',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Smoked_catfish_on_sale.jpg'},
    cassava:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Kwanga-chikwangue.jpg/960px-Kwanga-chikwangue.jpg',alt:'Vente de kwanga ou chikwangue au Congo',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Kwanga-chikwangue.jpg'},
    madesu:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tshaka_Madesu_%28Beans_%EF%BC%86_cassava_leaves_stew%29.jpg/960px-Tshaka_Madesu_%28Beans_%EF%BC%86_cassava_leaves_stew%29.jpg',alt:'Plat congolais de haricots et feuilles de manioc',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Tshaka_Madesu_(Beans_%EF%BC%86_cassava_leaves_stew).jpg'},
    chicken:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Soso_Ya_Sauce.jpg/960px-Soso_Ya_Sauce.jpg',alt:'Soso ya sauce, plat de poulet à Kinshasa',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Soso_Ya_Sauce.jpg'},
    bread:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Pain_Victoire_%28Victory_Bread%29.jpg/960px-Pain_Victoire_%28Victory_Bread%29.jpg',alt:'Pain Victoire vendu à Kinshasa',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Pain_Victoire_(Victory_Bread).jpg'},
    milk:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Yogurt.jpg?width=900',alt:'Bar à yaourt en République démocratique du Congo',credit:'Orrling · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Yogurt.jpg'},
    frozen:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Soso_Ya_Sauce.jpg/960px-Soso_Ya_Sauce.jpg',alt:'Poulet préparé à la façon congolaise, photo d’illustration',credit:'OussamaHamama · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Soso_Ya_Sauce.jpg'},
    fries:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Les_frites.jpg?width=900',alt:'Frites, photo d’illustration',credit:'Mundo raro · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Les_frites.jpg'},
    juice:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Ginger_Juice,_with_other_Herbs._Traditional_Congolese_Juice_to_treat_Cold_Cough_and_Sore_Throat.jpg?width=900',alt:'Jus traditionnel congolais au gingembre',credit:'Rahul Tilak · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Ginger_Juice,_with_other_Herbs._Traditional_Congolese_Juice_to_treat_Cold_Cough_and_Sore_Throat.jpg'},
    water:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Vendor_Selling_Water_and_Soda_at_Kinshasa,_DRC.jpg?width=900',alt:'Vendeur d’eau et de sodas à Kinshasa',credit:'Rahtilak123 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Vendor_Selling_Water_and_Soda_at_Kinshasa,_DRC.jpg'},
    oil:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Le_vendeur_d%27huile_de_palme.jpg?width=900',alt:'Vendeur d’huile de palme au marché Kapela à Kinshasa',credit:'Myra vah · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Le_vendeur_d%27huile_de_palme.jpg'}
  };
  const product = (id,name,category,price,unit,emoji,photo,priceSource='') => ({id,name,category,price,unit,emoji,photo,priceSource});
  const products = [
    // Fruits et légumes — 15 références
    product('plantain','Bananes plantain',categories[0],4500,'botte','🍌','banana'),
    product('banana-sweet','Bananes douces',categories[0],5000,'lot de 6','🍌','banana'),
    product('oranges','Oranges',categories[0],6000,'lot de 6','🍊','orange'),
    product('mango','Mangues de saison',categories[0],5000,'lot de 3','🥭','fruits'),
    product('pineapple','Ananas',categories[0],6500,'pièce','🍍','fruits'),
    product('avocado','Avocats mûrs',categories[0],1800,'pièce','🥑','fruits'),
    product('tomato','Tomates fraîches',categories[0],5500,'panier de 1 kg','🍅','vegetables'),
    product('onion','Oignons rouges',categories[0],5000,'kg','🧅','vegetables'),
    product('garlic','Ail frais',categories[0],2500,'tas','🧄','vegetables'),
    product('pepper','Piment frais',categories[0],1500,'mesure','🌶️','vegetables'),
    product('eggplant','Aubergines africaines',categories[0],2500,'mesure','🍆','vegetables'),
    product('cassava-leaves','Feuilles de manioc (pondu)',categories[0],3500,'botte','🌿','madesu'),
    product('pondu-ready','Pondu préparé',categories[0],5000,'barquette','🍲','madesu'),
    product('okra','Gombo frais',categories[0],2500,'mesure','🥬','vegetables'),
    product('cassava-root','Manioc frais',categories[0],7000,'sac de 5 kg','🫚','cassava'),
    // Poissons et produits de la mer — 15 références
    product('capitaine','Poisson capitaine',categories[1],23000,'kg','🐟','fish','acpCold'),
    product('tuna','Thon congelé',categories[1],13500,'kg','🐟','fish','acpCold'),
    product('mikila','Mikila congelé',categories[1],18500,'kg','🐟','smokedFish','acpCold'),
    product('mabundu','Mabundu congelé',categories[1],12000,'kg','🐟','fish','acpCold'),
    product('salted-fish-kg','Poisson salé',categories[1],26500,'kg','🐟','smokedFish','acpCold'),
    product('salted-fish-piece','Poisson salé, pièce moyenne',categories[1],8583,'pièce','🐟','smokedFish','ministry'),
    product('tilapia','Tilapia frais',categories[1],9500,'kg','🐟','fish'),
    product('mpiodi','Chinchard Mpiodi 18+',categories[1],8500,'kg','🐟','fish'),
    product('chinchard-20','Chinchard 20+',categories[1],10000,'kg','🐟','fish'),
    product('chinchard-25','Chinchard 25+',categories[1],12500,'kg','🐟','fish'),
    product('catfish-smoked','Silure fumé',categories[1],14000,'kg','🐠','smokedFish'),
    product('river-fish','Poisson frais du fleuve',categories[1],18000,'kg','🐟','fish'),
    product('sardine','Sardines congelées',categories[1],12000,'kg','🐟','fish'),
    product('sole','Sole congelée',categories[1],19000,'kg','🐠','fish'),
    product('shrimp','Crevettes surgelées',categories[1],25000,'kg','🦐','fish'),
    // Viandes et volailles — 15 références
    product('chicken-thigh','Cuisse de poulet',categories[2],7500,'kg','🍗','frozen','acpCold'),
    product('chicken-11','Poulet nu, poids 11',categories[2],11500,'pièce','🍗','chicken'),
    product('chicken-12','Poulet nu, poids 12',categories[2],12500,'pièce','🍗','chicken'),
    product('chicken-13','Poulet nu, poids 13',categories[2],13500,'pièce','🍗','chicken'),
    product('chicken-14','Poulet nu, poids 14',categories[2],15000,'pièce','🍗','chicken'),
    product('wilki-11','Poulet Wilki, poids 11',categories[2],11000,'pièce','🍗','chicken'),
    product('wilki-13','Poulet Wilki, poids 13',categories[2],18500,'pièce','🍗','chicken'),
    product('gizzard','Gésier de volaille',categories[2],8000,'kg','🍗','frozen','acpCold'),
    product('pork-ribs','Côtis de porc',categories[2],9000,'kg','🥩','frozen','acpCold'),
    product('turkey-tail','Croupions de dinde',categories[2],15000,'kg','🍗','frozen','acpCold'),
    product('chicken-liver','Foie de volaille',categories[2],6500,'kg','🥩','frozen','acpCold'),
    product('kidney','Rognon',categories[2],6500,'kg','🥩','frozen','acpCold'),
    product('beef-carton','Viande TS, carton de 20 kg',categories[2],340750,'carton de 20 kg','🥩','frozen','acpMeat'),
    product('beef-steak','Bœuf à braiser',categories[2],18000,'kg','🥩','frozen'),
    product('poultry-sausage','Saucisses de volaille',categories[2],8500,'kg','🌭','frozen'),
    // Céréales et produits agricoles — 15 références
    product('rice-local','Riz du Kongo',categories[3],12500,'sac de 5 kg','🍚','cassava'),
    product('rice-import','Riz long grain',categories[3],19000,'sac de 5 kg','🍚','cassava'),
    product('rice-25','Riz long grain',categories[3],65000,'sac de 25 kg','🍚','cassava'),
    product('semolina-5','Semoule de maïs',categories[3],9500,'sac de 5 kg','🌽','cassava'),
    product('semolina-25','Semoule de maïs',categories[3],47000,'sac de 25 kg','🌽','cassava'),
    product('cassava-flour','Farine de manioc',categories[3],12000,'sac de 5 kg','🫓','cassava'),
    product('maize-flour','Farine de maïs',categories[3],12000,'sac de 5 kg','🌽','cassava'),
    product('beans-red','Haricots rouges',categories[3],8500,'sac de 2 kg','🫘','madesu'),
    product('beans-white','Haricots blancs',categories[3],9000,'sac de 2 kg','🫘','madesu'),
    product('peanuts','Arachides décortiquées',categories[3],5500,'kg','🥜','madesu'),
    product('corn-cobs','Maïs frais en épis',categories[3],5000,'lot de 6','🌽','vegetables'),
    product('peas','Pois cassés',categories[3],6000,'kg','🫘','madesu'),
    product('millet','Millet local',categories[3],6000,'kg','🌾','cassava'),
    product('fufu-flour','Farine de fufu',categories[3],11000,'sac de 5 kg','🫓','cassava'),
    product('kwanga','Kwanga / chikwangue',categories[3],1800,'pièce','🫓','cassava'),
    // Produits frais et congelés — 15 références
    product('soured-milk','Lait caillé',categories[4],3500,'bouteille de 1 L','🥛','milk'),
    product('uht-milk','Lait UHT',categories[4],7500,'brique de 1 L','🥛','milk'),
    product('powder-milk','Lait en poudre',categories[4],17000,'boîte de 500 g','🥛','milk'),
    product('yogurt','Yaourt nature',categories[4],8000,'lot de 4 pots','🥛','milk'),
    product('drink-yogurt','Yaourt à boire',categories[4],4500,'bouteille','🥛','milk'),
    product('eggs-half-dozen','Œufs frais',categories[4],3500,'lot de 6','🥚','vegetables'),
    product('eggs-tray','Œufs frais',categories[4],18000,'plateau de 30','🥚','vegetables'),
    product('butter','Beurre',categories[4],6500,'barquette de 200 g','🧈','milk'),
    product('margarine','Margarine',categories[4],4500,'pot de 500 g','🧈','milk'),
    product('cheese-portions','Fromage fondu',categories[4],7000,'boîte de 8 portions','🧀','milk'),
    product('cheese-block','Fromage en bloc',categories[4],12000,'bloc de 250 g','🧀','milk'),
    product('frozen-fries','Frites congelées',categories[4],6500,'sachet de 1 kg','🍟','fries','acpCold'),
    product('frozen-vegetables','Mélange de légumes congelés',categories[4],7500,'sachet de 1 kg','🥦','vegetables'),
    product('frozen-thighs','Cuisse de poulet congelée',categories[4],7500,'kg','🍗','frozen','acpCold'),
    product('frozen-sausages','Saucisses congelées',categories[4],8500,'kg','🌭','frozen'),
    // Autres produits, boissons et eau — 15 références
    product('palm-oil','Huile de palme',categories[5],6000,'bouteille de 1 L','🫙','oil'),
    product('refined-oil','Huile raffinée',categories[5],6500,'bouteille de 1 L','🫙','oil'),
    product('sugar','Sucre granulé',categories[5],5500,'sac de 1 kg','🧂','cassava'),
    product('honey','Miel local',categories[5],9500,'pot de 500 g','🍯','fruits'),
    product('ginger-juice','Jus de gingembre',categories[5],6000,'bouteille de 1 L','🧃','juice'),
    product('bissap-juice','Jus de bissap',categories[5],6000,'bouteille de 1 L','🧃','juice'),
    product('pineapple-juice','Jus d’ananas',categories[5],7000,'bouteille de 1 L','🧃','juice'),
    product('passion-juice','Jus de maracuja',categories[5],8000,'bouteille de 1 L','🧃','juice'),
    product('canadian-water','Eau Canadian Pure',categories[5],3500,'bouteille de 1,5 L','💧','water'),
    product('swissta-water','Eau Swissta',categories[5],3500,'bouteille de 1,5 L','💧','water'),
    product('alpina-water','Eau Alpina',categories[5],3500,'bouteille de 1,5 L','💧','water'),
    product('large-water','Eau potable grand format',categories[5],12000,'bonbonne de 18,9 L','💧','water'),
    product('cola','Boisson gazeuse goût cola',categories[5],1500,'bouteille de 33 cl','🥤','juice'),
    product('orange-soda','Boisson gazeuse orange',categories[5],1500,'bouteille de 33 cl','🥤','juice'),
    product('pain-victoire','Pain Victoire',categories[5],1000,'pièce','🍞','bread')
  ];
  const vendorTypes = [
    {label:'Primeur',kind:categories[0],emoji:'🥬'},
    {label:'Poissonnerie',kind:categories[1],emoji:'🐟'},
    {label:'Chambre froide',kind:categories[2],emoji:'❄️'},
    {label:'Produits agricoles',kind:categories[3],emoji:'🌾'},
    {label:'Frais et congelés',kind:categories[4],emoji:'🧊'},
    {label:'Boissons et épicerie',kind:categories[5],emoji:'🥤'}
  ];
  const slug = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase();
  function forCommune(commune) {
    const vendors=[],offers=[];
    vendorTypes.forEach((type,categoryIndex)=>{
      const categoryProducts=products.filter(item=>item.category===categories[categoryIndex]);
      for(let localIndex=0;localIndex<5;localIndex++){
        const number=categoryIndex*5+localIndex+1;
        const vendor={id:`${slug(commune)}-${String(number).padStart(2,'0')}`,name:`${type.label} ${commune} ${String(number).padStart(2,'0')}`,commune,kind:type.kind,emoji:type.emoji,address:`Point de vente fictif · zone marché de ${commune}`,demo:true};
        vendors.push(vendor);
        for(let slot=0;slot<6;slot++){
          const item=categoryProducts[(localIndex*3+slot)%categoryProducts.length];
          const variation=item.priceSource?0:((number*7+slot*3)%7-3)*.015;
          const photo=photos[item.photo];
          offers.push({
            id:`offer-${vendor.id}-${item.id}`,name:item.name,category:item.category,emoji:item.emoji,imageAlt:photo.alt,
            price:Math.max(100,Math.round(item.price*(1+variation))),unit:item.unit,stock:5+((number*3+slot*5)%24),
            seller:vendor.name,sellerId:vendor.id,sellerType:type.label,location:commune,market:`Zone marché de ${commune}`,
            image:photo.src,imageAlt:photo.alt,imageCredit:photo.credit,imagePage:photo.url,
      imageChanges:'Photo d’illustration; elle ne représente pas le stock réel du vendeur.',
            badge:'Vendeur démo',priceSource:item.priceSource,priceSourceDetail:item.priceSource?sources[item.priceSource]:null,benchmarkPrice:item.price,
            demo:true
          });
        }
      }
    });
    return {vendors,offers};
  }
  window.MF_CATALOG={communes,categories,products,photos,sources,vendorTypes,forCommune};
})();
