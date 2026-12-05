const wrap = (body) => `<div style="background:#f6f3ea;padding:24px 0;font-family:Georgia,serif">
<div style="max-width:560px;margin:auto;background:#ffffff;border-top:6px solid #1c4a30;padding:36px 32px;color:#12301f;font-size:16px;line-height:1.7">
<div style="font-size:30px;letter-spacing:2px;color:#b8923f;margin-bottom:20px">Rootèva</div>${body}
<p style="margin-top:28px">Warmly,<br>The Rootèva Team 🌿</p></div></div>`;
const btn = (url, label) => `<p style="text-align:center;margin:28px 0"><a href="${url}" style="background:#1c4a30;color:#fff;padding:14px 28px;border-radius:30px;text-decoration:none;font-family:Arial,sans-serif">${label}</a></p>`;

exports.welcome = (name, url) => wrap(`
<p>Hello ${name || 'there'},</p>
<p>We're glad you're here! 💚</p>
<p>Welcome to Rootèva, where we believe haircare should be simple, accessible and enjoyable.</p>
<p>Whether you're trying to maintain your hair, improve your haircare routine, reduce breakage or simply understand how to care for your hair better, we're here to make your journey a little easier.</p>
<p>We believe that healthy haircare starts with understanding your hair, choosing suitable products and building consistent habits.</p>
<p>And to make your first experience with us even better, here's a little welcome gift:</p>
<p style="text-align:center;font-size:20px"><b>Enjoy 10% OFF your first purchase!</b><br>Use code: <b style="border:1px dashed #b8923f;padding:4px 14px">WELCOME10</b></p>
<p>Explore our collection of haircare essentials designed to support your haircare routine.</p>
${btn(url, 'SHOP OUR COLLECTION')}
<p>We're also going to be sharing useful haircare tips, product education and updates to help you make better haircare choices.</p>
<p>We're happy to have you as part of our community.</p>
<p>Here's to better haircare habits and beautiful hair!</p>`);

exports.value = (name, url) => wrap(`
<p>Hello ${name || 'there'},</p>
<p>Sometimes, the problem isn't that you're not taking care of your hair. It may be that you're doing certain things without realising they could be making your haircare routine more difficult.</p>
<p>Let's talk about four common haircare mistakes you should be mindful of.</p>
<p><b>1. Treating your hair without understanding what it needs.</b><br>Not every hair concern requires the same product. Dryness, breakage, tangling and scalp concerns may require different approaches. Understanding your hair's needs is a better starting point than buying every product you see.</p>
<p><b>2. Skipping conditioning.</b><br>Shampooing is an important part of cleansing, but conditioning is also important for improving softness, manageability and reducing friction during handling. Don't overlook conditioning when building your routine.</p>
<p><b>3. Being too rough with your hair.</b><br>Excessive pulling, aggressive detangling and unnecessary tension can contribute to hair breakage. Handle your hair gently, especially when it's wet or tangled, and use techniques suitable for your hair.</p>
<p><b>4. Expecting instant results.</b><br>Haircare requires patience. Switching products constantly, expecting overnight changes or believing every hair growth promise you see online can lead to frustration. Give your routine time, pay attention to how your hair responds and make informed adjustments.</p>
<p><b>The takeaway?</b><br>You don't need an unnecessarily complicated haircare routine. You need to understand your hair, choose suitable products and be consistent with habits that support its care.</p>
<p>At Rootèva, we believe that better haircare begins with better understanding.</p>
<p>If you're ready to explore products that can complement your haircare routine, we'd love to help.</p>
${btn(url, 'EXPLORE OUR PRODUCTS')}
<p>Until next time, take good care of your hair. 💚</p>`);
