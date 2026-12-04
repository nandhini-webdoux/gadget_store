1.Why use Next.js instead of a plain React (Vite) app? Explain with SEO, first load speed
and SSR.
Next.js provides built-in features like SSR, SEO optimization, routing, and image optimization. React with Vite requires additional setup for many of these features.
When the first page loading speed is faster when use the server side rendering. also SEO are using in next.js.

2.What is file-based routing in the App Router? What do page.js , layout.js ,
template.js , loading.js , error.js and not-found.js do? 
In react we use the route and the next.js has the file based routing that is the same file name with the correct folder and the endpoints can connect automatically.
page.js is actual content of the page. layout.js is the stucture of the UI and loading.js is display the content until the loading, error.js is the error displaying codes comes under this file, not found.js is also if the page is not found the code comes under this file.

3.Layout vs template: what is the difference in behaviour when you navigate between
pages?
the both layout and template is used for UI structure. the difference when navigate between pages means displaying the content after navigation. 
in layout it still remembers the page content whereas template is not.

4.Server components vs client components: when do you need 'use client' ? Name 3 things that only work in client components.
Server Components run on the server and are mainly used for fetching data and accessing backend resources, while Client Components handle user interactions.
use client is used when using the react hooks, event handling and browser API.

5.Explain SSR, SSG, ISR and CSR. Which page in your project uses which, and why?
SSR- server side rendering the all serverside actions are done like db calling, fetching data.
SSG- static site generation is while building the html page is generated. rarely used pages are comes under.
ISR-
CSR- client side rendering is all the browser side or user interactions comes under.

6.How does fetch caching and revalidation work in your Next.js version? Show the
options you used ( force-cache , no-store , next: { revalidate } ).
In Next.js 16, force-cache reuses cached data, no-store fetches fresh data for every request, and next: { revalidate: 60 } refreshes cached data after 60 seconds.

7.What do generateStaticParams and dynamicParams do on a [id] page?
generateStaticParams defines dynamic route IDs to generate during the build. dynamicParams = true allows other IDs to be generated on demand, while false returns a 404 for IDs not listed.

8.How is a Route Handler different from an Express route? When would you use one?
the route handler is using the same route.js file and the project stucture and endpoints comes into here.

9.What is the difference between NEXT_PUBLIC_ env variables and normal env
variables? Which one can a browser see?
NEXT_PUBLIC_ env variables is also store the private variable but the browser can see the variable.
normal env variables are to store the sensitive variable like database name and password,api key and secret key.

10.What do next/image and next/font give you compared to a normal img tag and a
CSS font link?
using these next/image and next/font they can access after import these builtin library. this is useful for making changes.

11.How does the Metadata API help SEO? Difference between static metadata and
generateMetadata.
Metadata API improves SEO by providing page titles, descriptions, and social sharing information for search engines. Static metadata is used for fixed pages, while generateMetadata generates dynamic metadata based on data, such as product details.

12.What is hydration? Give one example of a hydration mismatch.
Hydration is the process where React connects JavaScript functionality and event handlers to server-rendered HTML in the browser.