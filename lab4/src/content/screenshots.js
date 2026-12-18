// Скріншоти лежать у src/assets/toolsnap/. Збірка бере лише наявні файли.
const files = import.meta.glob("../assets/toolsnap/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

export function urlFor(name) {
  return files[`../assets/toolsnap/${name}`];
}

// У продакшені показуємо лише наявні файли, у dev — заглушки для відсутніх.
export function visibleShots(shots) {
  return shots.filter((s) => import.meta.env.DEV || urlFor(s.file));
}
