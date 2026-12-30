=== Bili Duplicate Media Cleaner ===
Contributors: biliplugins
Tags: duplicate images, media library, duplicate files, wp-cli, storage
Requires at least: 6.9
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Find and remove duplicate images and files. Posts that use a duplicate are switched to the file you keep, and you can undo it.

== Description ==

Over time, the same image or file often gets uploaded more than once. **Bili Duplicate Media Cleaner** finds the extra copies and removes them, so your media library stays tidy and uses less space.

If a post or product uses a copy you remove, it is switched to the file you keep.

* **Finds exact copies**, even when the file names are different.
* **Updates your content**, including posts, pages, featured images and WooCommerce product galleries.
* **Lets you undo.** Removed files go to a trash first, and you can restore them from there.
* **Skips what you want to keep**, using keywords you choose.
* **Works in the background**, so it can handle large media libraries.

Developers can also run it with WP-CLI: `wp bili-duplicate-media`.

== Installation ==

1. Go to **Plugins → Add New Plugin**, search for "Bili Duplicate Media Cleaner", then install and activate it.
2. Go to **Media → Duplicate Media Cleaner** and start a scan.
3. Review the files under **Media → Duplicates**.
4. Make a backup, then remove the duplicates you don't need.
5. When you're happy with the result, empty the trash to free up space.

== Frequently Asked Questions ==

= Will removing duplicates break my posts? =

Posts that use a removed copy are switched to the file you keep. Widgets, theme settings and some custom fields are not updated, so check those and make a backup first.

= Can I undo it? =

Yes. Open the Trash view under **Media → Duplicates** and restore the file. Other edits you made to your posts stay. Once you delete a file from the trash, it can't be restored.

= Does it find images that only look alike? =

No. It only finds files that are exactly the same.

= What happens when I delete the plugin? =

Its settings are removed, but no media files are deleted. Files still in its trash will show in your media library again, so empty the trash first if you don't want them.

== Screenshots ==

1. Plugin dashboard: scan your media library and remove duplicates.
2. More settings.

== Source code ==

The source code is on [GitHub](https://github.com/biliplugins/bili-duplicate-media-cleaner). To build it, run `pnpm install`, `composer install --no-dev` and `pnpm run build`. Background tasks use [Action Scheduler](https://actionscheduler.org/).

== Changelog ==

= 1.0.0 =

* First release.
