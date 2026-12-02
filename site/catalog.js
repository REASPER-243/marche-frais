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
    "market":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Kinshasa_Farmers%27_Market.jpg/960px-Kinshasa_Farmers%27_Market.jpg","alt":"Marché paysan de Kinshasa","credit":"OussamaHamama · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Kinshasa_Farmers%27_Market.jpg"},
    "alpina-water":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Bottle%2C_mineral_water_%28AM_1999.167.4-2%29.jpg/960px-Bottle%2C_mineral_water_%28AM_1999.167.4-2%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Eau Alpina","credit":"Campbell and Ehrenfried Co Ltd · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Bottle,_mineral_water_(AM_1999.167.4-2).jpg"},
    "avocado":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Avocado_fruit.jpg/960px-Avocado_fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Avocats mûrs","credit":"Denis kasozi · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Avocado_fruit.jpg"},
    "banana-sweet":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Ripe_bananas.jpg/960px-Ripe_bananas.jpg","alt":"Gros plan sur des bananes jaunes bien mûres, prêtes à manger","credit":"Kellychard kariuki · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Ripe_bananas.jpg"},
    "beans-red":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Red_kidney_beans_2024-11-27.jpg/960px-Red_kidney_beans_2024-11-27.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Haricots rouges","credit":"Bean appreciator · CC0","url":"https://commons.wikimedia.org/wiki/File:Red_kidney_beans_2024-11-27.jpg"},
    "beans-white":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Ojito_bolita_beans_with_white_back_drop.jpg/960px-Ojito_bolita_beans_with_white_back_drop.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Haricots blancs","credit":"Roemj9999 · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Ojito_bolita_beans_with_white_back_drop.jpg"},
    "beaufort":{"src":"https://bracongo.cd/uploads/boissons/image_1789337291_ea4269ae0d4c.png","alt":"Bouteille de bière Beaufort blonde","credit":"Bracongo · visuel officiel","url":"https://bracongo.cd/Nos-marques"},
    "beef-carton":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Beef_shank.jpg/960px-Beef_shank.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Viande TS, carton de 20 kg","credit":"Dragontail ys · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Beef_shank.jpg"},
    "beef-steak":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Raw_beef_steaks.jpg/960px-Raw_beef_steaks.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Bœuf à braiser","credit":"Иван · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Raw_beef_steaks.jpg"},
    "butter":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Butter_block.JPG/960px-Butter_block.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Beurre","credit":"Meanos · Public domain","url":"https://commons.wikimedia.org/wiki/File:Butter_block.JPG"},
    "canadian-water":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Water_bottle_3.jpg/960px-Water_bottle_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Eau Canadian Pure","credit":"Pranavshivakumar · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Water_bottle_3.jpg"},
    "capitaine":{"src":"https://freshperch.co.ug/slider/slider5.jpg","alt":"Poisson capitaine entier posé sur de la glace","credit":"Fresh Perch Limited · photo produit","url":"https://freshperch.co.ug/"},
    "cassava-flour":{"src":"https://rhbulk.com/cdn/shop/files/RHBulk_Organic_Cassava_Flour_Loose_01292024_010.jpg?v=1712257451&width=1445","alt":"Farine de manioc blanche en gros plan","credit":"RHBulk · photo produit","url":"https://rhbulk.com/products/cassava-flour"},
    "cassava-leaves":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Fresh_cassava_leaves_from_the_plant.jpg/960px-Fresh_cassava_leaves_from_the_plant.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Feuilles de manioc (pondu)","credit":"Attahokah · CC0","url":"https://commons.wikimedia.org/wiki/File:Fresh_cassava_leaves_from_the_plant.jpg"},
    "cassava-root":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Trocknung_und_Sammlung_von_Cassavawurzeln.jpg/960px-Trocknung_und_Sammlung_von_Cassavawurzeln.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Manioc frais","credit":"Myrmux · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Trocknung_und_Sammlung_von_Cassavawurzeln.jpg"},
    "catfish-smoked":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/ASC_Leiden_-_W.E.A._van_Beek_Collection_-_Dogon_markets_09_-_Smoked_catfish_at_the_Sangha_market%2C_Mali_1992.jpg/960px-ASC_Leiden_-_W.E.A._van_Beek_Collection_-_Dogon_markets_09_-_Smoked_catfish_at_the_Sangha_market%2C_Mali_1992.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Silure fumé","credit":"Wouter van Beek · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:ASC_Leiden_-_W.E.A._van_Beek_Collection_-_Dogon_markets_09_-_Smoked_catfish_at_the_Sangha_market,_Mali_1992.jpg"},
    "cheese-block":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Parmesan_cheese_knife_on_block_of_cheese.jpg/960px-Parmesan_cheese_knife_on_block_of_cheese.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Fromage en bloc","credit":"Benoît Prieur · CC0","url":"https://commons.wikimedia.org/wiki/File:Parmesan_cheese_knife_on_block_of_cheese.jpg"},
    "cheese-portions":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Wedge_of_Laughing_Cow_spreadable_cheese_Original_Creamy_Swiss_flavor.JPG/960px-Wedge_of_Laughing_Cow_spreadable_cheese_Original_Creamy_Swiss_flavor.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Fromage fondu","credit":"Dwight Burdette · CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Wedge_of_Laughing_Cow_spreadable_cheese_Original_Creamy_Swiss_flavor.JPG"},
    "chicken-11":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg/960px-Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poulet nu, poids 11","credit":"Nesnad · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg"},
    "chicken-12":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg/960px-Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poulet nu, poids 12","credit":"Nesnad · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg"},
    "chicken-13":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Raw_chicken_for_sale.jpg/960px-Raw_chicken_for_sale.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poulet nu, poids 13","credit":"ProjectManhattan · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Raw_chicken_for_sale.jpg"},
    "chicken-14":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg/960px-Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poulet nu, poids 14","credit":"Nesnad · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg"},
    "chicken-liver":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Broiler_liver.jpg/960px-Broiler_liver.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Foie de volaille","credit":"MEvalyn · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Broiler_liver.jpg"},
    "chicken-thigh":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Cuisse de poulet","credit":"gran · CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg"},
    "chinchard-20":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Mackerel_fish.jpg/960px-Mackerel_fish.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Chinchard 20+","credit":"Hariprasad Shetty10 · CC0","url":"https://commons.wikimedia.org/wiki/File:Mackerel_fish.jpg"},
    "chinchard-25":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Aylaa%28_Mackerel_fish%29.jpg/960px-Aylaa%28_Mackerel_fish%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Chinchard 25+","credit":"Pragathi. BH · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Aylaa(_Mackerel_fish).jpg"},
    "cola":{"src":"https://www.shoppi.cd/cdn/shop/files/ITM012148_Jeremy_1befaf3c-0d1f-4572-967a-31d2393f7aee_1080x.jpg?v=1790681964","alt":"Bouteille de Coca-Cola 30 cl vendue à Kinshasa","credit":"Shoppi S&K · photo produit","url":"https://www.shoppi.cd/en/products/coca-cola-plastic-btl-300ml"},
    "corn-cobs":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Brazilian_corn_on_the_cob.jpg/960px-Brazilian_corn_on_the_cob.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Maïs frais en épis","credit":"Ninatravassos · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Brazilian_corn_on_the_cob.jpg"},
    "cucumber":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Small_cucumber_-_vegetable.jpg/960px-Small_cucumber_-_vegetable.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Concombres","credit":"Tshrinivasan · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Small_cucumber_-_vegetable.jpg"},
    "drink-yogurt":{"src":"https://upload.wikimedia.org/wikipedia/commons/7/76/Drinkable_Yogurt.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","alt":"Photo réelle de Yaourt à boire","credit":"Rollcloud · CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Drinkable_Yogurt.png"},
    "eggplant":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Aubergine-Varianten.JPG/960px-Aubergine-Varianten.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Aubergines africaines","credit":"Grey Geezer · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Aubergine-Varianten.JPG"},
    "eggs-half-dozen":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Eggs_in_carton.jpg/960px-Eggs_in_carton.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Œufs frais","credit":"Schnee (User:Schneelocke) · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Eggs_in_carton.jpg"},
    "eggs-tray":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Trays_of_eggs.jpg/960px-Trays_of_eggs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Œufs frais","credit":"Sisnoe · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Trays_of_eggs.jpg"},
    "fanta-orange":{"src":"https://www.shoppi.cd/cdn/shop/files/FANTA_1080x.jpg?v=1735247025","alt":"Bouteille de Fanta Orange 30 cl vendue à Kinshasa","credit":"Shoppi S&K · photo produit","url":"https://www.shoppi.cd/products/fanta-plastic-btl-300ml"},
    "festa-ananas":{"src":"https://www.festa.cd/storage/407/Ananas-400-500x500.png","alt":"Bouteille de Festa Ananas 40 cl, marque de Kinshasa","credit":"Festa RDC · visuel officiel","url":"https://www.festa.cd/ananas"},
    "festa-maracuja":{"src":"https://www.festa.cd/storage/713/festa-maracuja-ok-normal.png","alt":"Bouteille de Festa Maracuja 40 cl, marque de Kinshasa","credit":"Festa RDC · visuel officiel","url":"https://www.festa.cd/maracuja"},
    "frozen-fries":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Frozen_French_Fries_1.jpg/960px-Frozen_French_Fries_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Frites congelées","credit":"LimoWreck · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Frozen_French_Fries_1.jpg"},
    "frozen-sausages":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/HK_SYP_Sai_Ying_Pun_%E6%A1%82%E9%A6%99%E8%A1%97_Kwai_Heung_Street_vegetable_food_shop_%E5%BB%9A%E5%B8%AB%E7%89%8C_Valley_Chef_brand_%E9%9B%9E%E8%82%89%E8%85%B8_Chicken_Franks_sausage_frozen_meat_May_2020_SS2_02.jpg/960px-HK_SYP_Sai_Ying_Pun_%E6%A1%82%E9%A6%99%E8%A1%97_Kwai_Heung_Street_vegetable_food_shop_%E5%BB%9A%E5%B8%AB%E7%89%8C_Valley_Chef_brand_%E9%9B%9E%E8%82%89%E8%85%B8_Chicken_Franks_sausage_frozen_meat_May_2020_SS2_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Saucisses congelées","credit":"Niuosu Yuremz · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:HK_SYP_Sai_Ying_Pun_%E6%A1%82%E9%A6%99%E8%A1%97_Kwai_Heung_Street_vegetable_food_shop_%E5%BB%9A%E5%B8%AB%E7%89%8C_Valley_Chef_brand_%E9%9B%9E%E8%82%89%E8%85%B8_Chicken_Franks_sausage_frozen_meat_May_2020_SS2_02.jpg"},
    "frozen-thighs":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raw_chicken_thighs.jpg/960px-Raw_chicken_thighs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Cuisse de poulet congelée","credit":"gran · CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg"},
    "frozen-vegetables":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Bag_of_frozen_rocoto.jpg/960px-Bag_of_frozen_rocoto.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Mélange de légumes congelés","credit":"ChildofMidnight, please attribute · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Bag_of_frozen_rocoto.jpg"},
    "fufu-flour":{"src":"https://cdn.freshdi.com/files/8d426020ba0b34d8af1b602d81a417ac.jpeg","alt":"Farine de manioc fine en gros plan","credit":"Freshdi · photo produit","url":"https://freshdi.com/product/MOCAF-CASSAVA-FLOUR"},
    "garlic":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Bunch_of_garlic_cloves.jpg/960px-Bunch_of_garlic_cloves.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Ail frais","credit":"Tomascastelazo · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Bunch_of_garlic_cloves.jpg"},
    "gizzard":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Part_of_Chicken_Gizzard.JPG/960px-Part_of_Chicken_Gizzard.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Gésier de volaille","credit":"Bjferstern · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Part_of_Chicken_Gizzard.JPG"},
    "honey":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Honey_jar_%28411317929%29.jpg/960px-Honey_jar_%28411317929%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Miel local","credit":"Nic McPhee from Morris, MN, USA · CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Honey_jar_(411317929).jpg"},
    "kidney":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/DFC_1757_Close-up_of_freshly_sliced_raw_beef_kidneys_piled_together_showing_the_deep_red_flesh_and_glossy_surfaces.jpg/960px-DFC_1757_Close-up_of_freshly_sliced_raw_beef_kidneys_piled_together_showing_the_deep_red_flesh_and_glossy_surfaces.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Rognon","credit":"PattayaPatrol · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:DFC_1757_Close-up_of_freshly_sliced_raw_beef_kidneys_piled_together_showing_the_deep_red_flesh_and_glossy_surfaces.jpg"},
    "kwanga":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Kwanga-chikwangue.jpg/960px-Kwanga-chikwangue.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Kwanga / chikwangue","credit":"OussamaHamama · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Kwanga-chikwangue.jpg"},
    "mabundu":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Red_snapper_fish%2Cjubail_fish_market%2C_Jubail_city-KSA_-_panoramio.jpg/960px-Red_snapper_fish%2Cjubail_fish_market%2C_Jubail_city-KSA_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Mabundu congelé","credit":"Suresh Babunair · CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Red_snapper_fish,jubail_fish_market,_Jubail_city-KSA_-_panoramio.jpg"},
    "maize-flour":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Shandong_Tai%27an_corn_flour.jpg/960px-Shandong_Tai%27an_corn_flour.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Farine de maïs","credit":"François Nguyen · CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Shandong_Tai%27an_corn_flour.jpg"},
    "mango":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Green_Mango_Fruit.jpg/960px-Green_Mango_Fruit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Mangues de saison","credit":"Mokkie · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Green_Mango_Fruit.jpg"},
    "margarine":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Margarine_picture.jpg/960px-Margarine_picture.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Margarine","credit":"Mr.jackal1880 · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Margarine_picture.jpg"},
    "mikila":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/HK_SKD_TKO_%E5%B0%87%E8%BB%8D%E6%BE%B3_Tseung_Kwan_O_%E6%97%A5%E5%87%BA%E5%BA%B7%E5%9F%8E_Lohas_Park_mall_Fresh_Supermarket_food_frozen_fish_fillet_February_2022_Px3.jpg/960px-HK_SKD_TKO_%E5%B0%87%E8%BB%8D%E6%BE%B3_Tseung_Kwan_O_%E6%97%A5%E5%87%BA%E5%BA%B7%E5%9F%8E_Lohas_Park_mall_Fresh_Supermarket_food_frozen_fish_fillet_February_2022_Px3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Mikila congelé","credit":"Chanaoide Gunhario Lihoma · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:HK_SKD_TKO_%E5%B0%87%E8%BB%8D%E6%BE%B3_Tseung_Kwan_O_%E6%97%A5%E5%87%BA%E5%BA%B7%E5%9F%8E_Lohas_Park_mall_Fresh_Supermarket_food_frozen_fish_fillet_February_2022_Px3.jpg"},
    "millet":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/White_finger_Millet.jpg/960px-White_finger_Millet.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Millet local","credit":"Nabimanya Norman · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:White_finger_Millet.jpg"},
    "mpiodi":{"src":"https://upload.wikimedia.org/wikipedia/commons/7/7d/Atlantic_Horse_Mackerel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","alt":"Photo réelle de Chinchard Mpiodi 18+","credit":"Kare Kare · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Atlantic_Horse_Mackerel.jpg"},
    "nkoyi":{"src":"https://bracongo.cd/img/blonde.webp","alt":"Bouteille de bière blonde N’koyi","credit":"Bracongo · visuel officiel","url":"https://bracongo.cd/Nos-marques"},
    "okra":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Okra_Vegetable.jpg/960px-Okra_Vegetable.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Gombo frais","credit":"Iwai-Dialax · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Okra_Vegetable.jpg"},
    "onion":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Red_Onion_on_White.JPG/960px-Red_Onion_on_White.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Oignons rouges","credit":"Colin · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Red_Onion_on_White.JPG"},
    "oranges":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Orange-Fruit-Pieces.jpg/960px-Orange-Fruit-Pieces.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Oranges","credit":"Evan-Amos · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Orange-Fruit-Pieces.jpg"},
    "pain-victoire":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Fresh_Scali_bread_loaf_from_Winter_Hill_Bakery.jpg/960px-Fresh_Scali_bread_loaf_from_Winter_Hill_Bakery.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Pain Victoire","credit":"Mmangan333 · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Fresh_Scali_bread_loaf_from_Winter_Hill_Bakery.jpg"},
    "palm-oil":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Palm_oil%2C_Guinea_Photo_1.jpg/960px-Palm_oil%2C_Guinea_Photo_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Huile de palme","credit":"Uzabiaga · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Palm_oil,_Guinea_Photo_1.jpg"},
    "peanuts":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Peanuts_%28Arachis_hypogaea%29_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_peeled.jpg/960px-Peanuts_%28Arachis_hypogaea%29_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_peeled.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Arachides décortiquées","credit":"Ivar Leidus · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Peanuts_(Arachis_hypogaea)_-_in_shell,_shell_cracked_open,_shelled,_peeled.jpg"},
    "peas":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/A_sack_of_split_peas_awaits_distribution_at_a_joint_WFP_ACTED_site_in_central_Bamako%2C_Mali_%288511068596%29.jpg/960px-A_sack_of_split_peas_awaits_distribution_at_a_joint_WFP_ACTED_site_in_central_Bamako%2C_Mali_%288511068596%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Pois cassés","credit":"DFID - UK Department for International Development · CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:A_sack_of_split_peas_awaits_distribution_at_a_joint_WFP_ACTED_site_in_central_Bamako,_Mali_(8511068596).jpg"},
    "pepper":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/DFC_6122_A_vibrant_pile_of_fresh_red_chilies_with_glossy_skins_and_bright_green_stems_ready_to_spice_up_any_dish.jpg/960px-DFC_6122_A_vibrant_pile_of_fresh_red_chilies_with_glossy_skins_and_bright_green_stems_ready_to_spice_up_any_dish.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Piment frais","credit":"PattayaPatrol · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:DFC_6122_A_vibrant_pile_of_fresh_red_chilies_with_glossy_skins_and_bright_green_stems_ready_to_spice_up_any_dish.jpg"},
    "pineapple":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Pineapple_fruit%2C_April_2023.jpg/960px-Pineapple_fruit%2C_April_2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Ananas","credit":"Grace789 · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Pineapple_fruit,_April_2023.jpg"},
    "plantain":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Banane_plantain_%28Musaceae%29.jpg/960px-Banane_plantain_%28Musaceae%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Bananes plantain vertes à cuire, en gros plan","credit":"Filo gèn' · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Banane_plantain_(Musaceae).jpg"},
    "pondu-ready":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tshaka_Madesu_%28Beans_%EF%BC%86_cassava_leaves_stew%29.jpg/960px-Tshaka_Madesu_%28Beans_%EF%BC%86_cassava_leaves_stew%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Pondu préparé","credit":"OussamaHamama · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Tshaka_Madesu_(Beans_%EF%BC%86_cassava_leaves_stew).jpg"},
    "pork-ribs":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Raw_pork_spareribs.jpg/960px-Raw_pork_spareribs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Côtis de porc","credit":"Mendaliv · Public domain","url":"https://commons.wikimedia.org/wiki/File:Raw_pork_spareribs.jpg"},
    "poultry-sausage":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Hmong_sausage_spicy_at_Como_Meats_Hmongtown_Marketplace.jpg/960px-Hmong_sausage_spicy_at_Como_Meats_Hmongtown_Marketplace.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Saucisses de volaille","credit":"Pingnova · CC0","url":"https://commons.wikimedia.org/wiki/File:Hmong_sausage_spicy_at_Como_Meats_Hmongtown_Marketplace.jpg"},
    "powder-milk":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/National_Dried_Milk.jpg/960px-National_Dried_Milk.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Lait en poudre","credit":"Oxfordian Kissuth · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:National_Dried_Milk.jpg"},
    "refined-oil":{"src":"https://upload.wikimedia.org/wikipedia/commons/1/1f/Corn_oil_%28mais%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","alt":"Photo réelle de Huile raffinée","credit":"Basilicofresco · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Corn_oil_(mais).jpg"},
    "rice-25":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Rice_Grains_1.jpg/960px-Rice_Grains_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Riz long grain","credit":"Gaurav_Dhwaj_Khadka · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Rice_Grains_1.jpg"},
    "rice-import":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Rice_Grains_1.jpg/960px-Rice_Grains_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Riz long grain","credit":"Gaurav_Dhwaj_Khadka · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Rice_Grains_1.jpg"},
    "rice-local":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Mushqbudji_rice_grains_close-up.jpg/960px-Mushqbudji_rice_grains_close-up.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Riz du Kongo","credit":"Zahoor Ahmad Reshi · CC0","url":"https://commons.wikimedia.org/wiki/File:Mushqbudji_rice_grains_close-up.jpg"},
    "river-fish":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Fresh_Silver_Pomfret_and_River_Fish_Arranged_on_Crushed_Ice_at_an_Indian_Fish_Market.jpg/960px-Fresh_Silver_Pomfret_and_River_Fish_Arranged_on_Crushed_Ice_at_an_Indian_Fish_Market.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poisson frais du fleuve","credit":"Compassfoodie · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Fresh_Silver_Pomfret_and_River_Fish_Arranged_on_Crushed_Ice_at_an_Indian_Fish_Market.jpg"},
    "salted-fish-kg":{"src":"https://upload.wikimedia.org/wikipedia/commons/d/df/Making_of_salted_dried_fish%2C_Shimoda%2C_Shizuoka%2C_Japan.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","alt":"Photo réelle de Poisson salé","credit":"User: (WT-shared) Shoestring at  wts wikivoyage · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Making_of_salted_dried_fish,_Shimoda,_Shizuoka,_Japan.JPG"},
    "salted-fish-piece":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Salted_Fish_for_sale.jpg/960px-Salted_Fish_for_sale.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poisson salé, pièce moyenne","credit":"Wilfredor · CC0","url":"https://commons.wikimedia.org/wiki/File:Salted_Fish_for_sale.jpg"},
    "sardine":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/26_Sardine_at_a_fish_market_in_Italy_-_free_photo_with_attribution_%28CC-BY%29.jpg/960px-26_Sardine_at_a_fish_market_in_Italy_-_free_photo_with_attribution_%28CC-BY%29.jpg","alt":"Sardines fraîches en gros plan","credit":"Marek Ślusarczyk · CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:26_Sardine_at_a_fish_market_in_Italy_-_free_photo_with_attribution_(CC-BY).jpg"},
    "semolina-25":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Shandong_Tai%27an_corn_flour.jpg/960px-Shandong_Tai%27an_corn_flour.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Semoule de maïs","credit":"François Nguyen · CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Shandong_Tai%27an_corn_flour.jpg"},
    "semolina-5":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Shandong_Tai%27an_corn_flour.jpg/960px-Shandong_Tai%27an_corn_flour.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Semoule de maïs","credit":"François Nguyen · CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Shandong_Tai%27an_corn_flour.jpg"},
    "shrimp":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/HK_SKD_TKO_%E5%AF%B6%E7%90%B3_Po_Lam_%E6%96%B0%E9%83%BD%E5%9F%8E%E4%B8%AD%E5%BF%83%E5%95%86%E5%A0%B4_Metro_City_Plaza_MCP_Three_Discovery_mall_%E6%83%A0%E5%BA%B7%E8%B6%85%E7%B4%9A%E5%B8%82%E5%A0%B4_Wellcome_Supermarket_frozen_shrimp_prawn_June_2022_Px3.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Crevettes surgelées","credit":"WFtowemH Marsihar · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:HK_SKD_TKO_%E5%AF%B6%E7%90%B3_Po_Lam_%E6%96%B0%E9%83%BD%E5%9F%8E%E4%B8%AD%E5%BF%83%E5%95%86%E5%A0%B4_Metro_City_Plaza_MCP_Three_Discovery_mall_%E6%83%A0%E5%BA%B7%E8%B6%85%E7%B4%9A%E5%B8%82%E5%A0%B4_Wellcome_Supermarket_frozen_shrimp_prawn_June_2022_Px3.jpg"},
    "sole":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Dover_sole_fish.jpg/960px-Dover_sole_fish.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Sole congelée","credit":"Vworlikar · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Dover_sole_fish.jpg"},
    "soured-milk":{"src":"https://upload.wikimedia.org/wikipedia/commons/9/90/Madila%28Fermented_milk%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","alt":"Photo réelle de Lait caillé","credit":"Bonolo Nikita Rankaga · CC0","url":"https://commons.wikimedia.org/wiki/File:Madila(Fermented_milk).jpg"},
    "sugar":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Sugar_crystals%2C_granulated.jpg/960px-Sugar_crystals%2C_granulated.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Sucre granulé","credit":"Muralikrishna m · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Sugar_crystals,_granulated.jpg"},
    "swissta-water":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Bottle%2C_mineral_water_%28AM_629578-4%29.jpg/960px-Bottle%2C_mineral_water_%28AM_629578-4%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Eau Swissta","credit":"Ideal Mineral Water & Cordial Co · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Bottle,_mineral_water_(AM_629578-4).jpg"},
    "tembo":{"src":"https://bracongo.cd/uploads/boissons/image_1789337556_21e8e7b79178.png","alt":"Bouteille de bière ambrée Tembo","credit":"Bracongo · visuel officiel","url":"https://bracongo.cd/Boisson/tembo"},
    "tilapia":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Liat_Portal_for_Foodie_Disorder_-_Whole_raw_tilapia_fish.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Whole_raw_tilapia_fish.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Tilapia frais","credit":"HaJunkiyada · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Whole_raw_tilapia_fish.jpg"},
    "tomato":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Tomates_apilados_2.jpg/960px-Tomates_apilados_2.jpg","alt":"Tomates rouges empilées, cadrées de près sans personne","credit":"Procsilas Moscas · CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Tomates_apilados_2.jpg"},
    "tuna":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Tuna_fish_9403.jpg/960px-Tuna_fish_9403.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Thon congelé","credit":"Vengolis · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Tuna_fish_9403.jpg"},
    "turkey-tail":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Meat_food_turkey.jpg/960px-Meat_food_turkey.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Croupions de dinde","credit":"John Harvey · Public domain","url":"https://commons.wikimedia.org/wiki/File:Meat_food_turkey.jpg"},
    "uht-milk":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/22-07-2017_Carton_of_UHT_Milk_of_Matinal_brand.JPG/960px-22-07-2017_Carton_of_UHT_Milk_of_Matinal_brand.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Lait UHT","credit":"Kolforn (Kolforn)\nI'd appreciate if you could mail me (Kolforn@gmail.com) if you want to use this picture out of the Wikimedia project scope.\n\n\n\n This file is licensed under the Creative Commons Attribution-Share Alike 4.0 International license.\nYou are free:\nto share – to copy, distribute and transmit the work\nto remix – to adapt the work\nUnder the following conditions:\nattribution – You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use.\nshare alike – If you remix, transform, or build upon the material, you must distribute your contributions under the same or compatible license as the original.https://creativecommons.org/licenses/by-sa/4.0CC BY-SA 4.0 Creative Commons Attribution-Share Alike 4.0 truetrue · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:22-07-2017_Carton_of_UHT_Milk_of_Matinal_brand.JPG"},
    "vitalo-grenadine":{"src":"https://www.shoppi.cd/cdn/shop/files/ITM012227_front_adf59d03-92db-4d81-85ff-f505798445d7_1024x1024.jpg?v=1735246460","alt":"Bouteille de Vitalo Grenadine 30 cl vendue à Kinshasa","credit":"Shoppi S&K · photo produit","url":"https://www.shoppi.cd/en/products/vitalo-grenadine-300ml"},
    "wilki-11":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg/960px-Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poulet Wilki, poids 11","credit":"Nesnad · CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg"},
    "wilki-13":{"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Raw_chicken.jpg/960px-Raw_chicken.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","alt":"Photo réelle de Poulet Wilki, poids 13","credit":"Bhaskaranaidu · CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Raw_chicken.jpg"},
    "yogurt":{"src":"https://upload.wikimedia.org/wikipedia/commons/d/d3/Thick_Plain_Yogurt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","alt":"Photo réelle de Yaourt nature","credit":"Johnnybam · CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Thick_Plain_Yogurt.jpg"}
  };
  const product = (id,name,category,price,unit,emoji,photo,priceSource='') => ({id,name,category,price,unit,emoji,photo:photos[id]?id:photo,priceSource});
  const products = [
    // Fruits et légumes — 16 références
    product('plantain','Bananes plantain vertes — à bouillir ou à griller',categories[0],4500,'botte','🍌','plantain'),
    product('banana-sweet','Bananes jaunes mûres — à manger',categories[0],5000,'lot de 6','🍌','banana'),
    product('oranges','Oranges',categories[0],6000,'lot de 6','🍊','orange'),
    product('mango','Mangues de saison',categories[0],5000,'lot de 3','🥭','fruits'),
    product('pineapple','Ananas',categories[0],6500,'pièce','🍍','fruits'),
    product('avocado','Avocats mûrs',categories[0],1800,'pièce','🥑','fruits'),
    product('tomato','Tomates fraîches',categories[0],5500,'panier de 1 kg','🍅','vegetables'),
    product('cucumber','Concombres',categories[0],4500,'kg','🥒','cucumber'),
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
    // Autres produits, boissons et eau — 16 références
    product('palm-oil','Huile de palme',categories[5],6000,'bouteille de 1 L','🫙','oil'),
    product('refined-oil','Huile raffinée',categories[5],6500,'bouteille de 1 L','🫙','oil'),
    product('sugar','Sucre granulé',categories[5],5500,'sac de 1 kg','🧂','cassava'),
    product('honey','Miel local',categories[5],9500,'pot de 500 g','🍯','fruits'),
    product('canadian-water','Eau Canadian Pure',categories[5],3500,'bouteille de 1,5 L','💧','water'),
    product('swissta-water','Eau Swissta',categories[5],3500,'bouteille de 1,5 L','💧','water'),
    product('alpina-water','Eau Alpina',categories[5],3500,'bouteille de 1,5 L','💧','water'),
    product('cola','Coca-Cola',categories[5],1050,'bouteille de 30 cl','🥤','cola'),
    product('fanta-orange','Fanta Orange',categories[5],1000,'bouteille de 30 cl','🥤','juice'),
    product('vitalo-grenadine','Vitalo Grenadine',categories[5],1000,'bouteille de 30 cl','🥤','juice'),
    product('festa-ananas','Festa Ananas',categories[5],1500,'bouteille de 40 cl','🥤','juice'),
    product('festa-maracuja','Festa Maracuja',categories[5],1500,'bouteille de 40 cl','🥤','juice'),
    product('tembo','Bière Tembo (18+)',categories[5],4500,'bouteille de 65 cl','🍺','beer'),
    product('nkoyi','Bière N’koyi (18+)',categories[5],5800,'bouteille de 65 cl','🍺','beer'),
    product('beaufort','Bière Beaufort (18+)',categories[5],3850,'bouteille de 33 cl','🍺','beer'),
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
            priceSource:item.priceSource,priceSourceDetail:item.priceSource?sources[item.priceSource]:null,benchmarkPrice:item.price,
            demo:true
          });
        }
      }
    });
    return {vendors,offers};
  }
  window.MF_CATALOG={communes,categories,products,photos,sources,vendorTypes,forCommune};
})();
