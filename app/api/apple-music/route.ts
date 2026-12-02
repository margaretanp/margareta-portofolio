import { NextResponse } from 'next/server';

interface ItunesSearchResult {
  trackName?: string;
  artistName?: string;
  collectionName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
  trackViewUrl?: string;
  trackTimeMillis?: number;
}

interface ItunesSearchResponse {
  resultCount?: number;
  results?: ItunesSearchResult[];
}

async function queryItunes(term: string, country?: string): Promise<ItunesSearchResult | null> {
  const params = new URLSearchParams({
    term,
    media: 'music',
    entity: 'song',
    limit: '5',
  });
  if (country) {
    params.set('country', country);
  }

  const res = await fetch(`https://itunes.apple.com/search?${params.toString()}`, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Mozilla/5.0 (compatible; MargaretaPortfolio/1.0)',
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(6000),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as ItunesSearchResponse;
  const results = data.results ?? [];
  if (results.length === 0) return null;

  return results.find((item) => Boolean(item.previewUrl)) ?? results[0];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const term = searchParams.get('term')?.trim();

  if (!term) {
    return NextResponse.json(
      { error: 'Missing term query parameter' },
      { status: 400 }
    );
  }

  try {
    let track = await queryItunes(term, 'ID');
    if (!track || !track.previewUrl) {
      const globalTrack = await queryItunes(term);
      if (globalTrack?.previewUrl || !track) {
        track = globalTrack ?? track;
      }
    }

    if (!track) {
      return NextResponse.json(
        {
          artworkUrl: null,
          previewUrl: null,
          trackViewUrl: null,
          collectionName: null,
          trackTimeMillis: null,
          fallback: true,
        },
        {
          headers: { 'Cache-Control': 'no-store' },
        }
      );
    }

    const artworkUrl = track.artworkUrl100
      ? track.artworkUrl100.replace(/\d+x\d+bb(?=\.\w+$)/i, '300x300bb')
      : null;

    const previewUrl = track.previewUrl ?? null;

    return NextResponse.json(
      {
        artworkUrl,
        previewUrl,
        trackViewUrl: track.trackViewUrl ?? null,
        collectionName: track.collectionName ?? null,
        trackTimeMillis: track.trackTimeMillis ?? null,
        fallback: false,
      },
      {
        headers: {
          'Cache-Control': previewUrl
            ? 'public, s-maxage=86400, stale-while-revalidate=604800'
            : 'no-store',
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        artworkUrl: null,
        previewUrl: null,
        trackViewUrl: null,
        collectionName: null,
        trackTimeMillis: null,
        fallback: true,
      },
      {
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }
}
