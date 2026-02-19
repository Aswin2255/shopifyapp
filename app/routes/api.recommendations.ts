// Handles OPTIONS preflight (GET loader)
export async function loader() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "https://dummy.myshopify.com",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, ngrok-skip-browser-warning",
    }
  })
}

export async function action({request}: {request: Request}) {
    try {
        const body = await request.json()
    const { cartproducts, allproducts } = body;

    const vendorSet = new Set(cartproducts.map((item:any)=>item.vendor));
    const variantIdSet = new Set(cartproducts.map((item:any)=>item.variant_id));

    const recomendedProducts:any = [];

    for(const products of allproducts){
        if(vendorSet.has(products.vendor) && !variantIdSet.has(products.variants[0].id)){
            recomendedProducts.push(products);
        }

    }


   return new Response(JSON.stringify({ products: recomendedProducts }), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "https://dummy.myshopify.com",
    }
  });

        
    } catch (error) {
        console.error("Error fetching recommendations:", error);
        
    }
}