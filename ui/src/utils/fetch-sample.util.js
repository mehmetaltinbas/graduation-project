// Pick a random sample (avoiding the one already loaded when possible) and
// fetch it as a File, so it flows through the same path as a user upload.
export async function fetchRandomSample(names, currentName) {
    const pool = names.length > 1 ? names.filter((n) => n !== currentName) : names;
    const name = pool[Math.floor(Math.random() * pool.length)];

    const res = await fetch(`${import.meta.env.BASE_URL}samples/${name}`);
    if (!res.ok) throw new Error(`Could not load sample "${name}".`);
    const blob = await res.blob();
    return new File([blob], name, { type: blob.type });
}
