export default function Video() {
return (
<section className="py-24 px-6 text-center">
<h2 className="text-4xl text-red-600 mb-8">Wedding Film</h2>
<div className="aspect-video max-w-3xl mx-auto bg-black">
<video controls className="w-full rounded-xl">
<source src="/video.mp4" type="video/mp4" />
</video>
</div>
</section>
)
}