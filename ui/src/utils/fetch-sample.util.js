export const sampleUrl = (name) => `${import.meta.env.BASE_URL}samples/${name}`;

// Fetch a sample as a File, so it flows through the same path as a user upload.
export async function fetchSample(name) {
    const res = await fetch(sampleUrl(name));
    if (!res.ok) throw new Error(`Could not load sample "${name}".`);
    const blob = await res.blob();
    return new File([blob], name, { type: blob.type });
}
