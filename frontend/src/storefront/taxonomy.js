// Stable URL and product category codes. Legacy category codes keep older products discoverable.
const rows = [
  ["uniforma", "Uniforma|Uniforms|Униформа", ["kostyumlar","koynekler","muhafize"], [
    ["polar-yay","Yay poları|Summer fleece|Летний флис"],["polar-qis","Qış poları|Winter fleece|Зимний флис"],
    ["kombinezon-yay","Yay kombinezonu|Summer coveralls|Летний комбинезон"],["kombinezon-qis","Qış kombinezonu|Winter coveralls|Зимний комбинезон"],
    ["odadavamli","Odadavamlı geyim|Flame-resistant clothing|Огнестойкая одежда"],["polar-hudi","Polar hudi|Fleece hoodie|Флисовое худи"],
    ["is-koyneyi","İş köynəyi|Work shirts|Рабочая рубашка"]]],
  ["godekce","Gödəkçə|Jackets|Куртки",["kurtkalar"],[
    ["qis","Qış gödəkçəsi|Winter jacket|Зимняя куртка"],["payiz","Payız gödəkçəsi|Autumn jacket|Осенняя куртка"]]],
  ["jilet","Jilet|Vests|Жилеты",["jiletler"],[
    ["yay","Yay jileti|Summer vest|Летний жилет"],["qis","Qış jileti|Winter vest|Зимний жилет"],["siqnal","Siqnal jileti|High-visibility vest|Сигнальный жилет"]]],
  ["qoruma","Fərdi qoruma vasitələri|Personal protection|Средства защиты",["papaqlar","qulaqliqlar","eynekler"],[
    ["debilqe","Dəbilqə|Helmet|Каска"],["kasket","Kasket|Bump cap|Каскетка"],["papaq","Papaq|Hat|Шапка"],["kepka","Kepka|Cap|Кепка"],
    ["maska","Maska|Mask|Маска"],["respirator","Respirator|Respirator|Респиратор"],["dielektrik","Dielektrik|Dielectric protection|Диэлектрическая защита"],
    ["qulaqliq","Qulaqlıq|Ear defenders|Наушники"],["siper","Sipər|Face shield|Щиток"],["eynek","Qoruyucu eynək|Safety glasses|Защитные очки"]]],
  ["ayaqqabi","Ayaqqabı|Footwear|Обувь",["ayaqqabilar"],[
    ["yay-qisa","Yay qısa ayaqqabısı|Low summer shoes|Летние полуботинки"],["uzun","Uzun çəkmə|Tall boots|Высокие ботинки"],
    ["sapoq-rezin","Rezin sapoq|Rubber boots|Резиновые сапоги"],["qaynaqci","Qaynaqçı botları|Welding boots|Ботинки сварщика"],["sabo-rezin","Rezin sabo|Rubber clogs|Резиновые сабо"]]],
  ["elcek","Əlcək|Gloves|Перчатки",["elcekler"],[
    ["fehle","Fəhlə əlcəyi|Work gloves|Рабочие перчатки"],["qaynaqci","Qaynaqçı əlcəyi|Welding gloves|Краги сварщика"],["neft","Neft əlcəyi|Oil-handling gloves|Перчатки для нефтяных работ"]]],
  ["aksesuar","Aksesuar və qoruyucu ləvazimatlar|Safety accessories|Защитные принадлежности",["nisanlar"],[
    ["tibbi-canta","Tibbi çanta|Medical bag|Медицинская сумка"],["serhed-lenti","Sərhəd lenti|Barrier tape|Оградительная лента"],
    ["yol-nisanlari","Yol nişanları|Road signs|Дорожные знаки"],["fener","Fənərlər|Torches|Фонари"]]],
];

function item(id, labels) {
  const [az, en, ru] = labels.split("|");
  return { id, az, en, ru };
}

export const departments = rows.map(([id, labels, legacy, subs]) => ({
  ...item(id, labels), legacy, subs: subs.map(([key, names]) => item(key, names)),
}));

export function catalogPath(group, sub, filters) {
  const query = new URLSearchParams();
  for (const key of ["search", "sort"]) {
    if (filters?.get(key)) query.set(key, filters.get(key));
  }
  if (group) query.set("group", group);
  if (sub) query.set("sub", sub);
  return query.size ? "/mehsullar?" + query : "/mehsullar";
}

export function normalize(value = "") {
  return value.toLocaleLowerCase("az").normalize("NFD").replace(/\p{M}/gu,"")
    .replaceAll("ə","e").replaceAll("ı","i").replaceAll("-"," ");
}

export function inDepartment(product, group) {
  return product.category === group.id || product.category?.startsWith(group.id + "/") || group.legacy.includes(product.category);
}

export function inSubcategory(product, group, sub) {
  if (!inDepartment(product, group)) return false;
  if (product.category?.includes("/")) return product.category === group.id + "/" + sub.id;
  const title = normalize(product.title);
  if (sub.id === "sapoq-rezin" && title.includes("rezin") && title.includes("cekme")) return true;
  if (sub.id === "eynek" && product.category === "eynekler") return true;
  if (sub.id === "qulaqliq" && product.category === "qulaqliqlar") return true;
  return [sub.az, sub.en, sub.ru].some(label => title.includes(normalize(label)))
    || normalize(sub.id).split(" ").every(word => title.includes(word));
}
