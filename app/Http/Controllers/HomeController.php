<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the JK Sons luxury landing page.
     */
    public function index(): Response
    {
        return Inertia::render('Home', [
            'heroData' => [
                'tag' => 'OUR BUSINESS',
                'title' => 'WE PATTERNED FOR PRECISION',
                'subtitle' => "NATURE'S RAREST, TRANSMUTED INTO RADIANT BRILLIANCE",
                'caption' => 'Polished perfection, the epitome of beauty',
            ],
            'valueBadges' => [
                ['id' => 1, 'title' => 'ETHICAL SOURCING', 'icon' => 'Gem'],
                ['id' => 2, 'title' => 'SUSTAINABLE PRACTICES', 'icon' => 'Leaf'],
                ['id' => 3, 'title' => 'ADVANCED TECHNOLOGY', 'icon' => 'Cpu'],
                ['id' => 4, 'title' => 'PEOPLE FIRST', 'icon' => 'Users'],
                ['id' => 5, 'title' => 'A BRIGHTER TOMORROW', 'icon' => 'Globe'],
            ],
            'timeline' => [
                [
                    'year' => '1969',
                    'title' => 'Early Vision and Growth',
                    'description' => 'Driven by a vision to revolutionize the diamond polishing landscape, Shailesh Kumar Jogani founded JK Sons in 1969 with a commitment to quality and craftsmanship.',

                ],
                [
                    'year' => '1970s',
                    'title' => 'Innovation in the 1970s',
                    'description' => 'JK Sons became the first in India to regularly polish diamonds of two carats and above, positioning the country as a leader in large polished diamonds.',

                ],
                [
                    'year' => 'Ongoing',
                    'title' => 'Commitment to Excellence',
                    'description' => 'Throughout its history, JK Sons has focused on providing high-quality diamonds at fair prices, underpinned by transparency and integrity. Over 90% of our clientele are repeat customers.',

                ],
                [
                    'year' => 'Global',
                    'title' => 'Establishing Global Leadership',
                    'description' => 'During the 1970s & 80s, JK Sons introduced key strategies that included focusing on high-standard diamonds and setting industry trends to establish itself as a trusted global leader.',

                ],
            ],
            'diamondShapes' => [
                ['name' => 'ROUND', 'subtitle' => 'Brilliance Redefined', 'cut' => 'Classic 58 Facets'],
                ['name' => 'OVAL', 'subtitle' => 'Modern Elegance', 'cut' => 'Elongated Brilliance'],
                ['name' => 'EMERALD', 'subtitle' => 'Timeless Sophistication', 'cut' => 'Step Cut Mirror'],
                ['name' => 'PEAR', 'subtitle' => 'Graceful Uniqueness', 'cut' => 'Teardrop Symmetry'],
                ['name' => 'CUSHION', 'subtitle' => 'Vintage Charm', 'cut' => 'Pillow Contour'],
                ['name' => 'HEART', 'subtitle' => 'A Symbol of Love', 'cut' => 'Romantic Craft'],
            ],
            'locations' => [
                ['name' => 'New York', 'region' => 'USA'],
                ['name' => 'Los Angeles', 'region' => 'USA'],
                ['name' => 'Dubai', 'region' => 'UAE'],
                ['name' => 'Shanghai', 'region' => 'China'],
                ['name' => 'Shenzhen', 'region' => 'China'],
                ['name' => 'Hong Kong', 'region' => 'HK SAR'],
                ['name' => 'Mumbai', 'region' => 'India (HQ)'],
            ],
        ]);
    }
}
