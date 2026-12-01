<?php
/**
 * Articles de blog : lecture de data/blogs.json et rendu du contenu structuré (blocs).
 * Le contenu n'est jamais traité comme du HTML : chaque texte est échappé.
 */

function blog_e($value): string
{
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

function blog_load_json(string $file): array
{
    $path = __DIR__ . '/../../../data/' . $file;
    $data = is_file($path) ? json_decode((string)file_get_contents($path), true) : null;
    return is_array($data) ? $data : [];
}

/** Article demandé via ?slug=… ; sans slug, l'article mis en avant puis le plus récent. */
function blog_find_article(array $articles, ?string $slug): ?array
{
    if ($slug !== null && $slug !== '') {
        foreach ($articles as $article) {
            if (($article['slug'] ?? null) === $slug) {
                return $article;
            }
        }
        return null;
    }
    usort($articles, fn ($a, $b) => strcmp($b['publishedDate'] ?? '', $a['publishedDate'] ?? ''));
    foreach ($articles as $article) {
        if (!empty($article['isFeatured'])) {
            return $article;
        }
    }
    return $articles[0] ?? null;
}

/** Les médias sont servis par Strapi : BLOG_MEDIA_BASE permet de préfixer le chemin (/uploads/…). */
function blog_media_url($path): string
{
    if (!is_string($path) || trim($path) === '') {
        return '';
    }
    if (preg_match('#^(https?:)?//#i', $path)) {
        return $path;
    }
    return rtrim((string)getenv('BLOG_MEDIA_BASE'), '/') . '/' . ltrim($path, '/');
}

function blog_date(?string $iso): array
{
    if (!$iso || ($time = strtotime($iso)) === false) {
        return ['', ''];
    }
    $months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    return [date('Y-m-d', $time), (int)date('j', $time) . ' ' . $months[(int)date('n', $time) - 1] . ' ' . date('Y', $time)];
}

function blog_inline(array $nodes): string
{
    $html = '';
    foreach ($nodes as $node) {
        if (!is_array($node)) {
            continue;
        }
        if (($node['type'] ?? '') === 'link') {
            $url = (string)($node['url'] ?? '');
            $safe = preg_match('#^(https?://|/|mailto:|tel:)#i', $url) ? $url : '#';
            $html .= '<a href="' . blog_e($safe) . '">' . blog_inline($node['children'] ?? []) . '</a>';
            continue;
        }
        $text = nl2br(blog_e($node['text'] ?? ''), false);
        foreach (['code' => 'code', 'bold' => 'strong', 'italic' => 'em', 'underline' => 'u', 'strikethrough' => 's'] as $flag => $tag) {
            if (!empty($node[$flag])) {
                $text = "<$tag>$text</$tag>";
            }
        }
        $html .= $text;
    }
    return $html;
}

function blog_blocks(array $blocks): string
{
    $html = '';
    foreach ($blocks as $block) {
        if (!is_array($block)) {
            continue;
        }
        $children = is_array($block['children'] ?? null) ? $block['children'] : [];
        switch ($block['type'] ?? '') {
            case 'paragraph':
                $inner = blog_inline($children);
                if (trim(strip_tags($inner)) !== '') {
                    $html .= "<p>$inner</p>\n";
                }
                break;
            case 'heading':
                $level = min(6, max(2, (int)($block['level'] ?? 2)));
                $html .= "<h$level>" . blog_inline($children) . "</h$level>\n";
                break;
            case 'list':
                $tag = ($block['format'] ?? '') === 'ordered' ? 'ol' : 'ul';
                $html .= "<$tag>\n";
                foreach ($children as $item) {
                    if (($item['type'] ?? '') === 'list') {
                        $html .= '<li>' . blog_blocks([$item]) . "</li>\n";
                    } else {
                        $html .= '<li>' . blog_inline($item['children'] ?? []) . "</li>\n";
                    }
                }
                $html .= "</$tag>\n";
                break;
            case 'quote':
                $html .= '<blockquote><p>' . blog_inline($children) . "</p></blockquote>\n";
                break;
        }
    }
    return $html;
}
