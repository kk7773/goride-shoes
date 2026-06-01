export async function POST(req: Request): Promise<Response> {
    try {
        const data = await req.json();

        const response = await fetch(
            process.env.GOOGLE_SCRIPT_URL as string,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            }
        );

        const result = await response.text();

        return Response.json({
            success: true,
            data: result,
        });
    } catch (error) {
        return Response.json(
            {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}