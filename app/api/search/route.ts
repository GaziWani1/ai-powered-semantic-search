import { getPineconeClient } from "@/app/lib/pinecone";
import { InferenceClient } from "@huggingface/inference"
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {

    try {
        const hf = new InferenceClient(process.env.HF_TOKEN);
        const { query } = await req.json();

        const response = await hf.featureExtraction({
            model: process.env.EMBEDING_MODEL,
            inputs: query
        });

        //CONVER RES INTO FLAT ARRAY

        const nrmlEmbedding = (embedding: unknown): number[] => {
            if (typeof embedding === "number") return [embedding]

            if (Array.isArray(embedding)) {
                return embedding.flatMap((item) => (Array.isArray(item) ? item : [item])).map(Number)
            }

            throw new Error("Invalid embedding formate")
        }

        const embding = nrmlEmbedding(response);

        // Query Pinecode db
        const indexName = process.env.PINECONE_INDEX || ""
        const pinecone = getPineconeClient()
        const index = pinecone.Index(indexName)

        const res = await pinecone.index(indexName).query({
            vector: embding as Number[],
            topK: 10,
            includeMetadata: true
        })


        const products = res.matches.map((match) => ({
            ...match.metadata,
            colors: typeof match?.metadata?.colors === "string" ? match.metadata?.colors.split("|") : [],
            features: typeof match?.metadata?.features === "string" ? match.metadata?.features.split("|") : [],

        }))

        return NextResponse.json(products)

    } catch (error) {
        console.error('Search error', error);
        return NextResponse.json({
            error: "Internal Server Error"
        })
    }
}