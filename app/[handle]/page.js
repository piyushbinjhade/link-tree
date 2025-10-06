import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";

export default async function Page({ params }) {
    const { handle } = await params

    const client = await clientPromise;
    const db = client.db("bittree");
    const collection = db.collection("links");

    const item = await collection.findOne({ handle })
    if (!item) {
        return notFound()
    }

    return <div className="flex min-h-screen bg-pink-300 justify-center items-start py-10">
        {item && <div className="photo flex justify-center flex-col items-center gap-4">
            <img src={item.pic} alt={`Profile picture for @${item.handle}`} className="w-24 h-24 rounded-full object-cover" />

            <span className="font-bold text-xl">@{item.handle}</span>
            <span className="desc w-80 text-center">{item.desc}</span>
            <div className="links">
                {item.links.map((item, index) => {
                    return <Link key={index} href={item.link}><div className="bg-purple-100 py-4 px-2 flex justify-center rounded-md my-3 min-w-96 shadow-lg" >

                        {item.linktext}
                    </div></Link>
                })}
            </div>
        </div>}
    </div>
} 