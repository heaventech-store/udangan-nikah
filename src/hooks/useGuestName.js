export default function useGuestName() {
const params = new URLSearchParams(window.location.search)
return params.get("to") || "Tamu Undangan"
}