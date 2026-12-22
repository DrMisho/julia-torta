@props(['cake'])
<article class="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
    <a href="{{ route('cakes.show', $cake->slug) }}" class="relative block aspect-[4/3] overflow-hidden bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
        <img
            src="{{ $cake->image_url }}"
            alt="{{ $cake->cake_name }} – {{ $cake->category?->name ?? 'Pasticceria Artigianale' }}"
            loading="lazy"
            referrerpolicy="no-referrer"
            class="h-full w-full object-cover object-[center_20%] transition-transform duration-300 group-hover:scale-[1.03]"
        >
    </a>

    <div class="flex flex-1 flex-col justify-between p-5">
        <div>
            <div class="flex items-center gap-2 text-xs text-ink-muted">
                <span>{{ $cake->category?->name ?? 'Artigianale' }}</span>
                @if($cake->servings)
                    <span aria-hidden="true">·</span>
                    <span class="truncate">{{ $cake->servings }}</span>
                @endif
            </div>

            <h3 class="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
                <a href="{{ route('cakes.show', $cake->slug) }}" class="transition-colors hover:text-brand">
                    {{ $cake->cake_name }}
                </a>
            </h3>

            <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                {{ $cake->description }}
            </p>
        </div>

        <div class="mt-5 flex items-baseline justify-between border-t border-line pt-4">
            <div class="flex items-baseline gap-1.5">
                <span class="text-base font-bold text-ink tabular-nums">{{ $cake->formatted_price }}</span>
                <span class="text-xs text-ink-muted">{{ $cake->unit }}</span>
            </div>
            <a href="{{ route('cakes.show', $cake->slug) }}" class="text-sm font-semibold text-brand transition-colors hover:text-brand-hover whitespace-nowrap shrink-0">
                Scopri dettagli
            </a>
        </div>
    </div>
</article>
