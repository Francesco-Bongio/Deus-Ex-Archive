import React from 'react';

interface FactionEmblemProps {
  factionId: string;
  className?: string;
}

export function FactionEmblem({ factionId, className = 'w-5 h-5' }: FactionEmblemProps) {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (factionId) {
    // Illuminati: All-Seeing Eye of Providence inside the truncated pyramid with radiant rays
    case 'illuminati':
      return (
        <svg {...commonProps}>
          <path d="M12 3.2L21 19.5H3L12 3.2Z" />
          <path d="M7.2 13.8C8.6 11.7 10.2 10.8 12 10.8C13.8 10.8 15.4 11.7 16.8 13.8C15.4 15.9 13.8 16.8 12 16.8C10.2 16.8 8.6 15.9 7.2 13.8Z" />
          <circle cx="12" cy="13.8" r="1.35" fill="currentColor" stroke="none" />
          <path d="M5.8 16.8H18.2" strokeOpacity="0.45" />
          <path d="M12 1.8V2.6M7.2 3.4L8 4.4M16.8 3.4L16 4.4" strokeOpacity="0.65" />
        </svg>
      );

    // Majestic 12 (MJ12): Iconic hand hovering over / grasping the globe
    case 'majestic-12':
      return (
        <svg {...commonProps}>
          {/* Globe */}
          <circle cx="12" cy="15" r="6" />
          <path d="M6.4 15H17.6" strokeOpacity="0.6" />
          <ellipse cx="12" cy="15" rx="2.6" ry="6" strokeOpacity="0.6" />
          {/* Grasping Hand hovering above the globe */}
          <path d="M8.5 5.2L9.4 2.8H14.6L15.5 5.2" />
          <path d="M7.2 11.2L8.4 6.5H15.6L16.8 11.2" />
          <path d="M10.4 6.5V10.2M12 6.5V9.8M13.6 6.5V10.2" />
        </svg>
      );

    // Sarif Industries: Sharp geometric faceted "S" ribbon emblem (Human Revolution)
    case 'sarif-industries':
      return (
        <svg {...commonProps}>
          <path d="M18.2 5.5L13.5 3.2H9.2L5.4 7L9.4 11H15.2L18.6 14.5L14.5 20.8H9.5L5.2 18.2" />
          <path d="M9.2 3.2L13.8 7.6H18.2" strokeOpacity="0.55" />
          <path d="M14.5 20.8L10 16.4H5.4" strokeOpacity="0.55" />
        </svg>
      );

    // VersaLife: Clinical pyramid / V-prism biotech corporate mark
    case 'versa-life':
      return (
        <svg {...commonProps}>
          <path d="M12 3L21 19.5H3L12 3Z" />
          <path d="M7.6 11.5L12 19.5L16.4 11.5H7.6Z" />
          <path d="M12 3V11.5" strokeOpacity="0.55" />
        </svg>
      );

    // Augmented Rights Coalition (ARC): Swept mechanical winged-A emblem (Mankind Divided)
    case 'arc':
      return (
        <svg {...commonProps}>
          {/* Central A-frame spire */}
          <path d="M8.8 19.5L12 6.5L15.2 19.5" />
          <path d="M10 15.2H14" />
          {/* Swept cybernetic wings flanking the spire */}
          <path d="M2.5 8.5L8.5 11.5L6.5 14.5L3 12.2" />
          <path d="M21.5 8.5L15.5 11.5L17.5 14.5L21 12.2" />
          <path d="M4.2 5.8L9.6 9.2M19.8 5.8L14.4 9.2" strokeOpacity="0.6" />
        </svg>
      );

    // ApostleCorp: Stylized ascending A-spire bisected by a sweeping orbital nanite ring (Invisible War)
    case 'apostle-corp':
      return (
        <svg {...commonProps}>
          <path d="M7 19.5L12 4.2L17 19.5" />
          <ellipse cx="12" cy="13.5" rx="8.8" ry="3.2" transform="rotate(-14 12 13.5)" />
          <circle cx="12" cy="4.2" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );

    // Gli Omar: Symmetrical hooded cyborg trader mask with twin optic lenses and triangular respirator
    case 'omar':
      return (
        <svg {...commonProps}>
          {/* Hood / skull silhouette */}
          <path d="M12 2.8C7.6 2.8 5 6 5 10.6L6.8 18.2L12 21.2L17.2 18.2L19 10.6C19 6 16.4 2.8 12 2.8Z" />
          {/* Twin circular optic goggles */}
          <circle cx="9.2" cy="10.8" r="1.6" />
          <circle cx="14.8" cy="10.8" r="1.6" />
          {/* Triangular respirator grille */}
          <path d="M9.6 15.5H14.4L12 18.5L9.6 15.5Z" />
        </svg>
      );

    // Nuovi Templari: Classic Knights Templar Cross Pattée inside a crusader shield/crest
    case 'templari-2072':
      return (
        <svg {...commonProps}>
          <path d="M9.6 3.5H14.4L13.1 10.2L20.5 9.6V14.4L13.8 13.1L14.4 20.5H9.6L10.9 13.8L3.5 14.4V9.6L10.2 10.9L9.6 3.5Z" />
          <path d="M12 7.5V16.5M7.5 12H16.5" strokeOpacity="0.4" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps}>
          <path d="M12 3L19.5 6.5V12.5C19.5 16.8 16.3 20.1 12 21.5C7.7 20.1 4.5 16.8 4.5 12.5V6.5L12 3Z" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
  }
}
