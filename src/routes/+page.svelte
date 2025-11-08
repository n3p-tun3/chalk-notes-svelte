<script lang="ts">
	import Button from '$lib/components/ui/button/button.svelte';
	import config from '../lib/config.json';
	import { SunIcon, MoonIcon } from 'lucide-svelte';
	import { toggleMode } from 'mode-watcher';
</script>

<svelte:head>
	<title>{config.name}</title>
</svelte:head>

<div
	class="no-scrollbar relative mx-auto flex h-screen w-[96%] items-center justify-center pt-4 md:w-2/5"
>
	<div class="flex flex-col gap-y-2">
		<div class="flex items-center justify-between">
			<div class="text-xl font-semibold">Chalk Notes</div>

			<Button onclick={toggleMode} variant="ghost" size="icon">
				<SunIcon
					class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 !transition-all dark:-rotate-90 dark:scale-0"
				/>
				<MoonIcon
					class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 !transition-all dark:rotate-0 dark:scale-100"
				/>
				<span class="sr-only">Toggle theme</span>
			</Button>
		</div>
		<div class="pb-5">
			Chalk Notes is one of the quickest ways to create and setup a modern blog site with Notion integration. 
			Forked from <a href="https://github.com/dagmawibabi/BareBlogs" target="_blank" class="text-blue-600">BareBlogs</a>, 
			it adds seamless Notion integration while keeping the simplicity you love. All you have to do is fork
			<a href="https://github.com/n3p-tun3/chalk-notes-svelte.git" target="_blank" class="text-blue-600"
				>this repository
			</a>
			and deploy it to a hosting provider like
			<a href="https://www.vercel.com" target="_blank" class="text-blue-600">Vercel</a>. This
			project is completely open-source and free to use. It's also very easy and straightforward to
			configure, use and customize. You can write directly in Notion or use traditional markdown files.
		</div>
		<div class="pb-5">
			Built with <a href="https://svelte.dev" target="_blank" class="text-blue-600"
				>SvelteKit</a
			>
			and
			<a href="https://tailwindcss.com" target="_blank" class="text-blue-600">TailwindCSS</a>
			with <a href="https://www.shadcn-svelte.com" target="_blank" class="text-blue-600">ShadCN</a> components.
			Features dark/light mode, responsive design, and seamless Notion integration. Write your blog posts in 
			<a href="https://www.notion.so" target="_blank" class="text-blue-600">Notion</a> or markdown - 
			the site automatically handles categorization, sorting, and styling.
		</div>
		<div class="pb-5">
			New to Markdown? Check out this <a
				href="https://www.markdownguide.org/"
				target="_blank"
				class="text-blue-600">introduction to Markdown</a
			>
			and this handy
			<a href="https://commonmark.org/help" target="_blank" class="text-blue-600">
				cheatsheet</a
			>. Or simply use our Notion integration for a familiar writing experience. Happy blogging!
		</div>
		<Button href="https://github.com/n3p-tun3/chalk-notes-svelte.git" target="_blank" variant="secondary"
			>Clone Repository</Button
		>
		<Button href="/blog">Goto Blogs</Button>
	</div>
</div>
