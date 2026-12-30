=== Bili Duplicate Media Cleaner ===
Contributors: biliplugins
Tags: duplicate images, media library, duplicate files, wp-cli, storage
Requires at least: 6.9
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Find and remove duplicate images and files. Your posts keep working, and you can bring a file back without losing your edits.

== Description ==

**Bili Duplicate Media Cleaner** finds files that were uploaded more than once and removes the extra copies. Posts that used a removed copy switch to the file you keep.

It is made for sites that keep changing after a cleanup, and for people who manage sites from the command line:

* **Undo doesn't roll back your posts.** Restoring a file changes back only the places that used it. Text you edited since stays, and so do images that always used the file you kept.
* **Clean up from WP-CLI.** Scan, list and remove duplicates, and empty the trash, from a terminal or a script.
* **You decide what is left alone.** Files that match your keywords are left out of scans and cleanups.

**Features:**

* Finds exact duplicates by comparing file contents (SHA-256), not file names.
* Updates image blocks, classic content, gallery and playlist shortcodes, featured images, WooCommerce product galleries and URLs in custom fields. Drafts, scheduled and private posts, synced patterns and templates are included.
* Moves removed copies to the plugin's own trash first. Restore them, or delete them for good.
* Works in the background, so large libraries don't time out.
* WP-CLI commands: `wp bili-duplicate-media scan`, `list-duplicates`, `remove-duplicates`, `empty-trash` and `config`.

== Installation ==

1. In WordPress, go to **Plugins → Add New Plugin**, search for "Bili Duplicate Media Cleaner", then install and activate it.
2. Go to **Media → Duplicate Media Cleaner** and start a scan.
3. Review the files found under **Media → Duplicates**.
4. Remove the duplicates you don't need. Make a backup first if this is a live site.

== Frequently Asked Questions ==

= Will removing duplicates break my posts? =

Before a copy is moved to the trash, the plugin changes the posts that use it to the file you keep: the image ID, the URLs of every image size, and the featured image. Two places are not changed: site options such as widgets and theme settings, and custom fields that store PHP objects. Make a backup before you remove many files.

= Can I undo it? =

Yes. Restore the file from the Trash view under **Media → Duplicates**. The content, featured images and product galleries that used it switch back to it, and other edits you made stay. If you added or removed copies of the same image in a post since, that post's content keeps the file you kept, which looks the same. Custom fields also keep it.

= Are files deleted at once? =

No. They stay on your server until you delete them from the plugin's trash or empty it. Permanent deletion can't be undone.

= Who can use it? =

Scanning, removing and restoring files changes posts across the site, so these actions need an administrator.

= What happens when I delete the plugin? =

Its settings are removed. Scan results, trash records and backups stay in the database, so they are still there if you install it again. No media files are deleted. While the plugin is not installed, files in its trash show as normal media files, so empty the trash first if you want them gone.

== Source code and building ==

The source code is public at [github.com/biliplugins/bili-duplicate-media-cleaner](https://github.com/biliplugins/bili-duplicate-media-cleaner). The admin screen is built from the files in `admin-ui/` in that repository. The built files are in `assets/`. `assets/admin.js` is written by hand and is not built.

To build it yourself you need Node.js 20 or later, pnpm and Composer. In a clone of the repository, run:

1. `pnpm install`
2. `composer install --no-dev`
3. `pnpm run build`

The built files are copied to `assets/`. The admin screen uses React Hook Form, TanStack Query, React Hot Toast, wouter, Framer Motion and React Icons (all MIT licensed or GPL compatible). Background jobs use [Action Scheduler](https://actionscheduler.org/) (GPLv3 or later), in `vendor/`.

== Changelog ==

= 1.0.0 =

* First release.
