import { addFilter } from "@wordpress/hooks";
import { BlockControls } from "@wordpress/block-editor";
import { ToolbarGroup, ToolbarButton } from "@wordpress/components";
import { aspectRatio } from "@wordpress/icons";

/**
 * 1. Add the isShrinking attribute to the core spacer.
 */
addFilter(
  "blocks.registerBlockType",
  "dhali/spacer-attributes",
  (settings, name) => {
    if (name === "core/spacer") {
      settings.attributes = {
        ...settings.attributes,
        isShrinking: {
          type: "boolean",
          default: false,
        },
      };
    }
    return settings;
  },
);

/**
 * 2. Inject the toggle button into the Block Toolbar.
 */
addFilter(
  "editor.BlockEdit",
  "dhali/spacer-toolbar-ui",
  (BlockEdit) => (props) => {
    if (props.name !== "core/spacer") {
      return <BlockEdit {...props} />;
    }

    const { attributes, setAttributes } = props;
    const { isShrinking } = attributes;

    return (
      <>
        <BlockControls>
          <ToolbarGroup>
            <ToolbarButton
              icon={aspectRatio}
              label="Toggle Shrinking Behavior"
              isActive={isShrinking}
              onClick={() => setAttributes({ isShrinking: !isShrinking })}
            />{" "}
          </ToolbarGroup>
        </BlockControls>

        {/* Wrap the editor output to apply the class visually in Gutenberg */}
        <div className={isShrinking ? "is-shrinking-spacer" : ""}>
          <BlockEdit {...props} />
        </div>
      </>
    );
  },
);

/**
 * 3. Add the custom class to the frontend markup when saved.
 */
addFilter(
  "blocks.getSaveContent.extraProps",
  "dhali/spacer-save-props",
  (props, blockType, attributes) => {
    if (blockType.name === "core/spacer" && attributes.isShrinking) {
      props.className = props.className
        ? `${props.className} is-shrinking-spacer`
        : "is-shrinking-spacer";
    }
    return props;
  },
);
