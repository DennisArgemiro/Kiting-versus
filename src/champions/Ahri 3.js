/**
 * Ahri champion data
 * Compatible with the Champion constructor in engine/unit.js
 */
export const Ahri = {
  alias: "Ahri",
  name: "Ahri",
  model: {
    archetype: "staff",
    palette: ["#e8e2f0", "#e0518a", "#9c7fb5"],
    height: 180,
    radius: 65,
    icon: "./assets/champions/Ahri.png",
  },
  icon: "./assets/champions/Ahri.png",
  stats: {
    health: 550,
    healthRegen: 4,
    armor: 20,
    magicResistance: 30,
    attackDamage: 55,
    attackRange: 525,
    attackSpeed: 2.5,
    attackCastTime: 0.3,
    attackPeriod: 0.5,
    movementSpeed: 330,
    visionRange: 550,
    isMelee: false,
    projectileSpeed: 1600,
  },
  spells: [
    {
      slot: "P",
      name: "Essence Theft",
      shape: "self",
      castTime: 0,
      speed: null,
      range: null,
      targeting: "Passive",
      projectile: false,
      damageType: null,
    },
    {
      slot: "Q",
      name: "Orb of Deception",
      shape: "linear",
      castTime: 0.25,
      speed: 1600,
      range: 880,
      targeting: "Direction",
      projectile: true,
      damageType: "MAGIC_DAMAGE",
      width: 80,
      length: 880,
    },
    {
      slot: "W",
      name: "Fox-Fire",
      shape: "self",
      castTime: 0.25,
      speed: null,
      range: 550,
      targeting: "Self",
      projectile: false,
      damageType: "MAGIC_DAMAGE",
    },
    {
      slot: "E",
      name: "Charm",
      shape: "linear",
      castTime: 0.25,
      speed: 1200,
      range: 975,
      targeting: "Direction",
      projectile: true,
      damageType: "MAGIC_DAMAGE",
      width: 60,
      length: 975,
    },
    {
      slot: "R",
      name: "Spirit Rush",
      shape: "self",
      castTime: 0,
      speed: null,
      range: 450,
      targeting: "Location",
      projectile: false,
      damageType: "MAGIC_DAMAGE",
    },
  ],
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 40,
              "segments": 32
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            22
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        80,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        148,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        30,
        90,
        0
      ],
      "rotation": [
        -0.25,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 9,
              "height": 9,
              "depth": 58
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#c9d2dd",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -10,
            -8
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 10,
              "height": 16,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            10,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 4,
              "radiusBottom": 5,
              "height": 120,
              "radialSegments": 8,
              "heightSegments": 1,
              "openEnded": false
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            72,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "IcosahedronGeometry",
            "parameters": {
              "radius": 12,
              "detail": 0
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          -18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          0,
          80,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              4,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 40,
                "height": 22,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              38,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 46,
                "height": 50,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              60,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 58,
                "height": 11,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 42,
                "height": 10,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          0,
          148,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              2,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 6,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              18,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 25,
                "height": 22,
                "depth": 23
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              27,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 27,
                "height": 8,
                "depth": 25
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          -30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          30,
          90,
          0
        ],
        "rotation": [
          -0.25,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 9,
                "height": 9,
                "depth": 58
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#c9d2dd",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -10,
              -8
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 10,
                "height": 16,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              10,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CylinderGeometry",
              "parameters": {
                "radiusTop": 4,
                "radiusBottom": 5,
                "height": 120,
                "radialSegments": 8,
                "heightSegments": 1,
                "openEnded": false
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              72,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "IcosahedronGeometry",
              "parameters": {
                "radius": 12,
                "detail": 0
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      }
    ]
  },
  "partNames": [
    "body",
    "torso",
    "head",
    "armL",
    "armR",
    "legL",
    "legR",
    "weapon"
  ],
  "bounds": {
    "height": 180,
    "radius": 65
  }
},
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 40,
              "segments": 32
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            22
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        80,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        148,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        30,
        90,
        0
      ],
      "rotation": [
        -0.25,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 9,
              "height": 9,
              "depth": 58
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#c9d2dd",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -10,
            -8
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 10,
              "height": 16,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            10,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 4,
              "radiusBottom": 5,
              "height": 120,
              "radialSegments": 8,
              "heightSegments": 1,
              "openEnded": false
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            72,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "IcosahedronGeometry",
            "parameters": {
              "radius": 12,
              "detail": 0
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          -18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          0,
          80,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              4,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 40,
                "height": 22,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              38,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 46,
                "height": 50,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              60,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 58,
                "height": 11,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 42,
                "height": 10,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          0,
          148,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              2,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 6,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              18,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 25,
                "height": 22,
                "depth": 23
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              27,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 27,
                "height": 8,
                "depth": 25
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          -30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "weapon",
        "position": [
          30,
          90,
          0
        ],
        "rotation": [
          -0.25,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 9,
                "height": 9,
                "depth": 58
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#c9d2dd",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -10,
              -8
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 10,
                "height": 16,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              10,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CylinderGeometry",
              "parameters": {
                "radiusTop": 4,
                "radiusBottom": 5,
                "height": 120,
                "radialSegments": 8,
                "heightSegments": 1,
                "openEnded": false
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              72,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "IcosahedronGeometry",
              "parameters": {
                "radius": 12,
                "detail": 0
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      }
    ]
  },
  "partNames": [
    "body",
    "torso",
    "head",
    "armL",
    "armR",
    "legL",
    "legR",
    "weapon"
  ],
  "bounds": {
    "height": 180,
    "radius": 65
  }
},
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 40,
              "segments": 32
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            22
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        80,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        148,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        30,
        90,
        0
      ],
      "rotation": [
        -0.25,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            10,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 4,
              "radiusBottom": 5,
              "height": 120,
              "radialSegments": 8,
              "heightSegments": 1,
              "openEnded": false
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            72,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "IcosahedronGeometry",
            "parameters": {
              "radius": 12,
              "detail": 0
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          -18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          0,
          80,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              4,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 40,
                "height": 22,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              38,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 46,
                "height": 50,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              60,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 58,
                "height": 11,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 42,
                "height": 10,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          0,
          148,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              2,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 6,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              18,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 25,
                "height": 22,
                "depth": 23
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              27,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 27,
                "height": 8,
                "depth": 25
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          -30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "",
        "position": [
          30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "weapon",
        "position": [
          30,
          90,
          0
        ],
        "rotation": [
          -0.25,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              10,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CylinderGeometry",
              "parameters": {
                "radiusTop": 4,
                "radiusBottom": 5,
                "height": 120,
                "radialSegments": 8,
                "heightSegments": 1,
                "openEnded": false
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              72,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "IcosahedronGeometry",
              "parameters": {
                "radius": 12,
                "detail": 0
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      }
    ]
  },
  "partNames": [
    "body",
    "torso",
    "head",
    "armL",
    "armR",
    "legL",
    "legR",
    "weapon"
  ],
  "bounds": {
    "height": 180,
    "radius": 65
  }
},
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 40,
              "segments": 32
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            22
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        80,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        148,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        30,
        140,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        18,
        84,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        30,
        90,
        0
      ],
      "rotation": [
        -0.25,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            10,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 4,
              "radiusBottom": 5,
              "height": 120,
              "radialSegments": 8,
              "heightSegments": 1,
              "openEnded": false
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            72,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "IcosahedronGeometry",
            "parameters": {
              "radius": 12,
              "detail": 0
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "body",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "legL",
        "position": [
          -18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "legR",
        "position": [
          18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "torso",
        "position": [
          0,
          80,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              4,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 40,
                "height": 22,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              38,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 46,
                "height": 50,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              60,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 58,
                "height": 11,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 42,
                "height": 10,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "head",
        "position": [
          0,
          148,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              2,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 6,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              18,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 25,
                "height": 22,
                "depth": 23
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              27,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 27,
                "height": 8,
                "depth": 25
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "armL",
        "position": [
          -30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "armR",
        "position": [
          30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8e2f0",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      {
        "name": "weapon",
        "position": [
          30,
          90,
          0
        ],
        "rotation": [
          -0.25,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              10,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CylinderGeometry",
              "parameters": {
                "radiusTop": 4,
                "radiusBottom": 5,
                "height": 120,
                "radialSegments": 8,
                "heightSegments": 1,
                "openEnded": false
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#b8a7c8",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              72,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "IcosahedronGeometry",
              "parameters": {
                "radius": 12,
                "detail": 0
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e0518a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      }
    ]
  },
  "partNames": [
    "body",
    "torso",
    "head",
    "armL",
    "armR",
    "legL",
    "legR",
    "weapon"
  ],
  "bounds": {
    "height": 180,
    "radius": 65
  }
},
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 40,
              "segments": 32
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            22
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "torso",
          "position": [
            0,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                4,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 40,
                  "height": 22,
                  "depth": 26
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                38,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 46,
                  "height": 50,
                  "depth": 28
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                60,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 58,
                  "height": 11,
                  "depth": 26
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 42,
                  "height": 10,
                  "depth": 28
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "head",
              "position": [
                0,
                63,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    2,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 6,
                      "depth": 12
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    18,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 25,
                      "height": 22,
                      "depth": 23
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    27,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 27,
                      "height": 8,
                      "depth": 25
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e0518a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armL",
              "position": [
                -29,
                57,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armR",
              "position": [
                29,
                57,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "weapon",
                  "position": [
                    0,
                    -30,
                    6
                  ],
                  "rotation": [
                    -0.25,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [
                    {
                      "name": "",
                      "position": [
                        0,
                        10,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "CylinderGeometry",
                        "parameters": {
                          "radiusTop": 4,
                          "radiusBottom": 5,
                          "height": 120,
                          "radialSegments": 8,
                          "heightSegments": 1,
                          "openEnded": false
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#b8a7c8",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        72,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "IcosahedronGeometry",
                        "parameters": {
                          "radius": 12,
                          "detail": 0
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#e0518a",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "legL",
          "position": [
            -15,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "legR",
          "position": [
            15,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "head",
          "position": [
            0,
            63,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                2,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 6,
                  "depth": 12
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                18,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 25,
                  "height": 22,
                  "depth": 23
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                27,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 27,
                  "height": 8,
                  "depth": 25
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armL",
          "position": [
            -29,
            57,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armR",
          "position": [
            29,
            57,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "weapon",
              "position": [
                0,
                -30,
                6
              ],
              "rotation": [
                -0.25,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    10,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "CylinderGeometry",
                    "parameters": {
                      "radiusTop": 4,
                      "radiusBottom": 5,
                      "height": 120,
                      "radialSegments": 8,
                      "heightSegments": 1,
                      "openEnded": false
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#b8a7c8",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    72,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "IcosahedronGeometry",
                    "parameters": {
                      "radius": 12,
                      "detail": 0
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e0518a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        63,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -29,
        57,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        29,
        57,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "weapon",
          "position": [
            0,
            -30,
            6
          ],
          "rotation": [
            -0.25,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                10,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "CylinderGeometry",
                "parameters": {
                  "radiusTop": 4,
                  "radiusBottom": 5,
                  "height": 120,
                  "radialSegments": 8,
                  "heightSegments": 1,
                  "openEnded": false
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                72,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "IcosahedronGeometry",
                "parameters": {
                  "radius": 12,
                  "detail": 0
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -15,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        15,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        0,
        -30,
        6
      ],
      "rotation": [
        -0.25,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            10,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 4,
              "radiusBottom": 5,
              "height": 120,
              "radialSegments": 8,
              "heightSegments": 1,
              "openEnded": false
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            72,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "IcosahedronGeometry",
            "parameters": {
              "radius": 12,
              "detail": 0
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "body",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "torso",
            "position": [
              0,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  4,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 40,
                    "height": 22,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  38,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 46,
                    "height": 50,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e8e2f0",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  60,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 58,
                    "height": 11,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  16,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 42,
                    "height": 10,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "head",
                "position": [
                  0,
                  63,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      2,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 6,
                        "depth": 12
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      18,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 25,
                        "height": 22,
                        "depth": 23
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      27,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 27,
                        "height": 8,
                        "depth": 25
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e0518a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armL",
                "position": [
                  -29,
                  57,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armR",
                "position": [
                  29,
                  57,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "weapon",
                    "position": [
                      0,
                      -30,
                      6
                    ],
                    "rotation": [
                      -0.25,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [
                      {
                        "name": "",
                        "position": [
                          0,
                          10,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "CylinderGeometry",
                          "parameters": {
                            "radiusTop": 4,
                            "radiusBottom": 5,
                            "height": 120,
                            "radialSegments": 8,
                            "heightSegments": 1,
                            "openEnded": false
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#b8a7c8",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
                        "position": [
                          0,
                          72,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "IcosahedronGeometry",
                          "parameters": {
                            "radius": 12,
                            "detail": 0
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#e0518a",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "name": "legL",
            "position": [
              -15,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "legR",
            "position": [
              15,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          }
        ]
      }
    ]
  },
  "partNames": [
    "body",
    "torso",
    "head",
    "armL",
    "armR",
    "legL",
    "legR",
    "weapon"
  ],
  "bounds": {
    "height": 180,
    "radius": 65
  }
},
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 40,
              "segments": 32
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            22
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "torso",
          "position": [
            0,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                4,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 40,
                  "height": 22,
                  "depth": 26
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                38,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 46,
                  "height": 50,
                  "depth": 28
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                60,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 58,
                  "height": 11,
                  "depth": 26
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 42,
                  "height": 10,
                  "depth": 28
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "head",
              "position": [
                0,
                63,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    2,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 6,
                      "depth": 12
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    18,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 25,
                      "height": 22,
                      "depth": 23
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    27,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 27,
                      "height": 8,
                      "depth": 25
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e0518a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armL",
              "position": [
                -29,
                57,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armR",
              "position": [
                29,
                57,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "weapon",
                  "position": [
                    5,
                    -30,
                    22
                  ],
                  "rotation": [
                    -0.15,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [
                    {
                      "name": "",
                      "position": [
                        0,
                        10,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "CylinderGeometry",
                        "parameters": {
                          "radiusTop": 4,
                          "radiusBottom": 5,
                          "height": 120,
                          "radialSegments": 8,
                          "heightSegments": 1,
                          "openEnded": false
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#b8a7c8",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        72,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "IcosahedronGeometry",
                        "parameters": {
                          "radius": 12,
                          "detail": 0
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#e0518a",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "legL",
          "position": [
            -15,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "legR",
          "position": [
            15,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "head",
          "position": [
            0,
            63,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                2,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 6,
                  "depth": 12
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                18,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 25,
                  "height": 22,
                  "depth": 23
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                27,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 27,
                  "height": 8,
                  "depth": 25
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armL",
          "position": [
            -29,
            57,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armR",
          "position": [
            29,
            57,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "weapon",
              "position": [
                5,
                -30,
                22
              ],
              "rotation": [
                -0.15,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    10,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "CylinderGeometry",
                    "parameters": {
                      "radiusTop": 4,
                      "radiusBottom": 5,
                      "height": 120,
                      "radialSegments": 8,
                      "heightSegments": 1,
                      "openEnded": false
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#b8a7c8",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    72,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "IcosahedronGeometry",
                    "parameters": {
                      "radius": 12,
                      "detail": 0
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e0518a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        63,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -29,
        57,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        29,
        57,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "weapon",
          "position": [
            5,
            -30,
            22
          ],
          "rotation": [
            -0.15,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                10,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "CylinderGeometry",
                "parameters": {
                  "radiusTop": 4,
                  "radiusBottom": 5,
                  "height": 120,
                  "radialSegments": 8,
                  "heightSegments": 1,
                  "openEnded": false
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                72,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "IcosahedronGeometry",
                "parameters": {
                  "radius": 12,
                  "detail": 0
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -15,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        15,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        5,
        -30,
        22
      ],
      "rotation": [
        -0.15,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            10,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 4,
              "radiusBottom": 5,
              "height": 120,
              "radialSegments": 8,
              "heightSegments": 1,
              "openEnded": false
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            72,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "IcosahedronGeometry",
            "parameters": {
              "radius": 12,
              "detail": 0
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "body",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "torso",
            "position": [
              0,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  4,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 40,
                    "height": 22,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  38,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 46,
                    "height": 50,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e8e2f0",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  60,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 58,
                    "height": 11,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  16,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 42,
                    "height": 10,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "head",
                "position": [
                  0,
                  63,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      2,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 6,
                        "depth": 12
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      18,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 25,
                        "height": 22,
                        "depth": 23
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      27,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 27,
                        "height": 8,
                        "depth": 25
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e0518a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armL",
                "position": [
                  -29,
                  57,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armR",
                "position": [
                  29,
                  57,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "weapon",
                    "position": [
                      5,
                      -30,
                      22
                    ],
                    "rotation": [
                      -0.15,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [
                      {
                        "name": "",
                        "position": [
                          0,
                          10,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "CylinderGeometry",
                          "parameters": {
                            "radiusTop": 4,
                            "radiusBottom": 5,
                            "height": 120,
                            "radialSegments": 8,
                            "heightSegments": 1,
                            "openEnded": false
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#b8a7c8",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
                        "position": [
                          0,
                          72,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "IcosahedronGeometry",
                          "parameters": {
                            "radius": 12,
                            "detail": 0
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#e0518a",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "name": "legL",
            "position": [
              -15,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "legR",
            "position": [
              15,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          }
        ]
      }
    ]
  },
  "partNames": [
    "body",
    "torso",
    "head",
    "armL",
    "armR",
    "legL",
    "legR",
    "weapon"
  ],
  "bounds": {
    "height": 180,
    "radius": 65
  }
},
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 40,
              "segments": 32
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            22
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "torso",
          "position": [
            0,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                4,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 40,
                  "height": 22,
                  "depth": 26
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                38,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 46,
                  "height": 50,
                  "depth": 28
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                60,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 58,
                  "height": 11,
                  "depth": 26
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 42,
                  "height": 10,
                  "depth": 28
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "head",
              "position": [
                0,
                63,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    2,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 6,
                      "depth": 12
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    18,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 25,
                      "height": 22,
                      "depth": 23
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    27,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 27,
                      "height": 8,
                      "depth": 25
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e0518a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armL",
              "position": [
                -29,
                57,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armR",
              "position": [
                29,
                57,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e8c39a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "weapon",
                  "position": [
                    5,
                    -30,
                    22
                  ],
                  "rotation": [
                    -0.15,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [
                    {
                      "name": "",
                      "position": [
                        0,
                        10,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "CylinderGeometry",
                        "parameters": {
                          "radiusTop": 4,
                          "radiusBottom": 5,
                          "height": 120,
                          "radialSegments": 12,
                          "heightSegments": 1,
                          "openEnded": false
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#b8a7c8",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        72,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "IcosahedronGeometry",
                        "parameters": {
                          "radius": 12,
                          "detail": 0
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#e0518a",
                        "emissive": "#e0518a",
                        "emissiveIntensity": 0.35,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        30,
                        0
                      ],
                      "rotation": [
                        1.5707963267948966,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "TorusGeometry",
                        "parameters": {
                          "radius": 6,
                          "tube": 1.8,
                          "radialSegments": 8,
                          "tubularSegments": 16,
                          "arc": 6.283185307179586
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#c9d2dd",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        52,
                        0
                      ],
                      "rotation": [
                        1.5707963267948966,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "TorusGeometry",
                        "parameters": {
                          "radius": 5.4,
                          "tube": 1.8,
                          "radialSegments": 8,
                          "tubularSegments": 16,
                          "arc": 6.283185307179586
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#c9d2dd",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "legL",
          "position": [
            -15,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "legR",
          "position": [
            15,
            78,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "head",
          "position": [
            0,
            63,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                2,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 6,
                  "depth": 12
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                18,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 25,
                  "height": 22,
                  "depth": 23
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                27,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 27,
                  "height": 8,
                  "depth": 25
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armL",
          "position": [
            -29,
            57,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armR",
          "position": [
            29,
            57,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e8c39a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "weapon",
              "position": [
                5,
                -30,
                22
              ],
              "rotation": [
                -0.15,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    10,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "CylinderGeometry",
                    "parameters": {
                      "radiusTop": 4,
                      "radiusBottom": 5,
                      "height": 120,
                      "radialSegments": 12,
                      "heightSegments": 1,
                      "openEnded": false
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#b8a7c8",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    72,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "IcosahedronGeometry",
                    "parameters": {
                      "radius": 12,
                      "detail": 0
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#e0518a",
                    "emissive": "#e0518a",
                    "emissiveIntensity": 0.35,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    30,
                    0
                  ],
                  "rotation": [
                    1.5707963267948966,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "TorusGeometry",
                    "parameters": {
                      "radius": 6,
                      "tube": 1.8,
                      "radialSegments": 8,
                      "tubularSegments": 16,
                      "arc": 6.283185307179586
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#c9d2dd",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    52,
                    0
                  ],
                  "rotation": [
                    1.5707963267948966,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "TorusGeometry",
                    "parameters": {
                      "radius": 5.4,
                      "tube": 1.8,
                      "radialSegments": 8,
                      "tubularSegments": 16,
                      "arc": 6.283185307179586
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#c9d2dd",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        63,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -29,
        57,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        29,
        57,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e8c39a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "weapon",
          "position": [
            5,
            -30,
            22
          ],
          "rotation": [
            -0.15,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                10,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "CylinderGeometry",
                "parameters": {
                  "radiusTop": 4,
                  "radiusBottom": 5,
                  "height": 120,
                  "radialSegments": 12,
                  "heightSegments": 1,
                  "openEnded": false
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#b8a7c8",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                72,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "IcosahedronGeometry",
                "parameters": {
                  "radius": 12,
                  "detail": 0
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#e0518a",
                "emissive": "#e0518a",
                "emissiveIntensity": 0.35,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                30,
                0
              ],
              "rotation": [
                1.5707963267948966,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "TorusGeometry",
                "parameters": {
                  "radius": 6,
                  "tube": 1.8,
                  "radialSegments": 8,
                  "tubularSegments": 16,
                  "arc": 6.283185307179586
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#c9d2dd",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                52,
                0
              ],
              "rotation": [
                1.5707963267948966,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "TorusGeometry",
                "parameters": {
                  "radius": 5.4,
                  "tube": 1.8,
                  "radialSegments": 8,
                  "tubularSegments": 16,
                  "arc": 6.283185307179586
                }
              },
              "material": {
                "type": "MeshLambertMaterial",
                "color": "#c9d2dd",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -15,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        15,
        78,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        5,
        -30,
        22
      ],
      "rotation": [
        -0.15,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            10,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 4,
              "radiusBottom": 5,
              "height": 120,
              "radialSegments": 12,
              "heightSegments": 1,
              "openEnded": false
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#b8a7c8",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            72,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "IcosahedronGeometry",
            "parameters": {
              "radius": 12,
              "detail": 0
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#e0518a",
            "emissive": "#e0518a",
            "emissiveIntensity": 0.35,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            30,
            0
          ],
          "rotation": [
            1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "TorusGeometry",
            "parameters": {
              "radius": 6,
              "tube": 1.8,
              "radialSegments": 8,
              "tubularSegments": 16,
              "arc": 6.283185307179586
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#c9d2dd",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            52,
            0
          ],
          "rotation": [
            1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "TorusGeometry",
            "parameters": {
              "radius": 5.4,
              "tube": 1.8,
              "radialSegments": 8,
              "tubularSegments": 16,
              "arc": 6.283185307179586
            }
          },
          "material": {
            "type": "MeshLambertMaterial",
            "color": "#c9d2dd",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "body",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "torso",
            "position": [
              0,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  4,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 40,
                    "height": 22,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  38,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 46,
                    "height": 50,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e8e2f0",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  60,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 58,
                    "height": 11,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  16,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 42,
                    "height": 10,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "head",
                "position": [
                  0,
                  63,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      2,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 6,
                        "depth": 12
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      18,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 25,
                        "height": 22,
                        "depth": 23
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      27,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 27,
                        "height": 8,
                        "depth": 25
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e0518a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armL",
                "position": [
                  -29,
                  57,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armR",
                "position": [
                  29,
                  57,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "weapon",
                    "position": [
                      5,
                      -30,
                      22
                    ],
                    "rotation": [
                      -0.15,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [
                      {
                        "name": "",
                        "position": [
                          0,
                          10,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "CylinderGeometry",
                          "parameters": {
                            "radiusTop": 4,
                            "radiusBottom": 5,
                            "height": 120,
                            "radialSegments": 12,
                            "heightSegments": 1,
                            "openEnded": false
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#b8a7c8",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
                        "position": [
                          0,
                          72,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "IcosahedronGeometry",
                          "parameters": {
                            "radius": 12,
                            "detail": 0
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#e0518a",
                          "emissive": "#e0518a",
                          "emissiveIntensity": 0.35,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
                        "position": [
                          0,
                          30,
                          0
                        ],
                        "rotation": [
                          1.5707963267948966,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "TorusGeometry",
                          "parameters": {
                            "radius": 6,
                            "tube": 1.8,
                            "radialSegments": 8,
                            "tubularSegments": 16,
                            "arc": 6.283185307179586
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#c9d2dd",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
                        "position": [
                          0,
                          52,
                          0
                        ],
                        "rotation": [
                          1.5707963267948966,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "TorusGeometry",
                          "parameters": {
                            "radius": 5.4,
                            "tube": 1.8,
                            "radialSegments": 8,
                            "tubularSegments": 16,
                            "arc": 6.283185307179586
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#c9d2dd",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "name": "legL",
            "position": [
              -15,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "legR",
            "position": [
              15,
              78,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#b8a7c8",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          }
        ]
      }
    ]
  },
  "partNames": [
    "body",
    "torso",
    "head",
    "armL",
    "armR",
    "legL",
    "legR",
    "weapon"
  ],
  "bounds": {
    "height": 180,
    "radius": 65
  }
},
  animations: {
  "idle": {
    "duration": 2,
    "loop": true,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0.8,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            -0.8,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0.02
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0.15,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            -0.1,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.05
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.05
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  },
  "walk": {
    "duration": 1,
    "loop": true,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.25": {
          "position": [
            0,
            1.5,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            1.5,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0.04
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            -0.04
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0.04
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0.1,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.8,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.6,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.8,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.6,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.8,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.6,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.25": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.25": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  },
  "attack": {
    "duration": 0.6,
    "loop": false,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            -1,
            0
          ],
          "rotation": [
            0.1,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.20": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            -0.7,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.40": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.20": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0.2,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.5,
            0.2,
            -0.2
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.15": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -1.6,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.2,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.2,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.2,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.15": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.2,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.1,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  },
  "death": {
    "duration": 1.5,
    "loop": false,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            -5,
            0
          ],
          "rotation": [
            0.5,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            -15,
            0
          ],
          "rotation": [
            1.3,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            -20,
            0
          ],
          "rotation": [
            1.57,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            1.57,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.5,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -1.2,
            0,
            -0.5
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -1.2,
            0,
            0.5
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.5,
            0,
            0.3
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.5,
            0,
            -0.3
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  }
}};